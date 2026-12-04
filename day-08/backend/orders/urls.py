from django.urls import path
from .views import OrderListCreateView, OrderStatusUpdateView

urlpatterns = [
    path('orders/', OrderListCreateView.as_view(), name='order_list_create'),
    path('orders/<int:pk>/status/', OrderStatusUpdateView.as_view(), name='order_status_update'),
]
