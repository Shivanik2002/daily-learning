from decimal import Decimal
from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status
from products.models import Product
from .models import Order

User = get_user_model()

class OrderAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.seller = User.objects.create_user(email='seller@shop.com', password='password123', role='seller')
        self.customer = User.objects.create_user(email='buyer@shop.com', password='password123', role='customer')
        self.product = Product.objects.create(seller=self.seller, name='Wireless Mouse', price=Decimal('40.00'), stock=5)

    def test_order_success(self):
        self.client.force_authenticate(user=self.customer)
        res = self.client.post(
            '/api/orders/',
            {"items": [{"product_id": self.product.id, "quantity": 2}], "total_amount": 1},
            format='json'
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Decimal(res.data['total_amount']), Decimal('80.00'))
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 3)

    def test_stock_fail(self):
        self.client.force_authenticate(user=self.customer)
        res = self.client.post(
            '/api/orders/',
            {"items": [{"product_id": self.product.id, "quantity": 10}]},
            format='json'
        )
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 5)

    def test_unauthorized(self):
        res = self.client.post('/api/orders/', {"items": [{"product_id": self.product.id, "quantity": 1}]}, format='json')
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

        order = Order.objects.create(customer=self.customer, total_amount=Decimal('40.00'))
        self.client.force_authenticate(user=self.customer)
        patch_res = self.client.patch(f'/api/orders/{order.id}/status/', {"status": "shipped"}, format='json')
        self.assertEqual(patch_res.status_code, status.HTTP_403_FORBIDDEN)
