from rest_framework import generics, status
from rest_framework.response import Response
from .models import Product, Cart, Order, User
from .serializers import ProductSerializer, CartSerializer, OrderSerializer, UserSerializer
class ProductList(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


class CartList(generics.ListAPIView):
    queryset = Cart.objects.all()
    serializer_class = CartSerializer
# Create your views here.

class OrderList(generics.ListAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

class RegisterUser(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer    

from rest_framework.views import APIView

class LoginUser(APIView):
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        try:
            user = User.objects.get(username=username, password=password)
            return Response(
                {
                    "message": "Login Successful",
                    "username": user.username,
                },
                status=status.HTTP_200_OK,
            )

        except User.DoesNotExist:
            return Response(
                {
                    "message": "Invalid Username or Password"
                },
                status=status.HTTP_400_BAD_REQUEST,
            )  

class CreateOrder(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer          

from rest_framework import generics
from .models import Product
from .serializers import ProductSerializer

# Create Product
class ProductCreate(generics.CreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


# Update Product
class ProductUpdate(generics.UpdateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


# Delete Product
class ProductDelete(generics.DestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer    