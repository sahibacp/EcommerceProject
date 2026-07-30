from django.urls import path
from .views import (
    ProductList,
    ProductCreate,
    ProductUpdate,
    ProductDelete,
    CartList,
    OrderList,
    RegisterUser,
    LoginUser,
    CreateOrder,
)

urlpatterns = [
    # Product APIs
    path('products/', ProductList.as_view(), name='product-list'),
    path('products/add/', ProductCreate.as_view(), name='product-add'),
    path('products/update/<int:pk>/', ProductUpdate.as_view(), name='product-update'),
    path('products/delete/<int:pk>/', ProductDelete.as_view(), name='product-delete'),

    # Cart APIs
    path('cart/', CartList.as_view(), name='cart-list'),

    # Order APIs
    path('orders/', OrderList.as_view(), name='order-list'),
    path('place-order/', CreateOrder.as_view(), name='place-order'),

    # Authentication APIs
    path('register/', RegisterUser.as_view(), name='register'),
    path('login/', LoginUser.as_view(), name='login'),
]