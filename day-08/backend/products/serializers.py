from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    seller_email = serializers.ReadOnlyField(source='seller.email')

    class Meta:
        model = Product
        fields = ['id', 'seller', 'seller_email', 'name', 'price', 'stock', 'is_active']
        read_only_fields = ['seller']

    def validate_price(self, value):
        if value <= 0:
            raise serializers.ValidationError("Price must be greater than 0.")
        return value
