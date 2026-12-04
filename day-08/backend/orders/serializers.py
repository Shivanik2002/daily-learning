from rest_framework import serializers
from .models import Order, OrderItem

class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.ReadOnlyField(source='product.name')

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_name', 'quantity', 'price']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    customer_email = serializers.ReadOnlyField(source='customer.email')

    class Meta:
        model = Order
        fields = ['id', 'customer', 'customer_email', 'total_amount', 'status', 'created_at', 'items']
        read_only_fields = ['customer', 'total_amount', 'status', 'created_at']
