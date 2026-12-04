from rest_framework import viewsets, permissions
from .models import Product
from .serializers import ProductSerializer

class IsSellerOwnerOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.role in ('seller', 'admin')

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.seller == request.user or request.user.role == 'admin'

class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [IsSellerOwnerOrReadOnly]

    def get_queryset(self):
        # Seller dashboard passes ?mine=true to view all their own products
        if self.request.query_params.get('mine') == 'true' and self.request.user.is_authenticated:
            return Product.objects.filter(seller=self.request.user).order_by('-id')
        return Product.objects.filter(is_active=True).order_by('-id')

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)
