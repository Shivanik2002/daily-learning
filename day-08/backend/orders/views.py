from decimal import Decimal
from django.db import transaction
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from products.models import Product
from .models import Order, OrderItem
from .serializers import OrderSerializer

class OrderListCreateView(generics.ListCreateAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return Order.objects.all().order_by('-created_at')
        if user.role == 'seller':
            return Order.objects.filter(items__product__seller=user).distinct().order_by('-created_at')
        return Order.objects.filter(customer=user).order_by('-created_at')

    def create(self, request, *args, **kwargs):
        items_data = request.data.get('items')
        if not items_data or not isinstance(items_data, list):
            return Response(
                {"detail": "Request body must contain a non-empty 'items' list."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            with transaction.atomic():
                order = Order.objects.create(customer=request.user, total_amount=Decimal('0.00'))
                calculated_total = Decimal('0.00')

                for entry in items_data:
                    product_id = entry.get('product_id')
                    quantity = entry.get('quantity')

                    if not product_id or not isinstance(quantity, int) or quantity <= 0:
                        raise ValueError("Each item must have a valid product_id and positive integer quantity.")

                    try:
                        product = Product.objects.select_for_update().get(id=product_id, is_active=True)
                    except (Product.DoesNotExist, ValueError, TypeError):
                        raise ValueError(f"Invalid product_id: {product_id}")

                    if product.stock < quantity:
                        raise ValueError(
                            f"Insufficient stock for '{product.name}'. Available: {product.stock}, requested: {quantity}."
                        )

                    OrderItem.objects.create(
                        order=order,
                        product=product,
                        quantity=quantity,
                        price=product.price
                    )

                    product.stock -= quantity
                    product.save()
                    calculated_total += product.price * quantity

                order.total_amount = calculated_total
                order.save()

        except ValueError as err:
            return Response({"detail": str(err)}, status=status.HTTP_400_BAD_REQUEST)

        return Response(self.get_serializer(order).data, status=status.HTTP_201_CREATED)


class OrderStatusUpdateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, pk):
        user = request.user
        if user.role not in ('seller', 'admin'):
            return Response(
                {"detail": "Only sellers or admins can update order status."},
                status=status.HTTP_403_FORBIDDEN
            )

        try:
            order = Order.objects.get(pk=pk)
        except Order.DoesNotExist:
            return Response({"detail": "Order not found."}, status=status.HTTP_404_NOT_FOUND)

        if user.role == 'seller' and not order.items.filter(product__seller=user).exists():
            return Response(
                {"detail": "You do not have permission to update this order."},
                status=status.HTTP_403_FORBIDDEN
            )

        new_status = request.data.get('status')
        if new_status not in dict(Order.STATUS_CHOICES):
            return Response({"detail": "Invalid status value."}, status=status.HTTP_400_BAD_REQUEST)

        with transaction.atomic():
            if new_status == 'cancelled' and order.status != 'cancelled':
                for item in order.items.select_related('product').all():
                    prod = Product.objects.select_for_update().get(id=item.product.id)
                    prod.stock += item.quantity
                    prod.save()

            order.status = new_status
            order.save()

        return Response(OrderSerializer(order).data, status=status.HTTP_200_OK)
