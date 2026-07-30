from django.contrib import admin
from .models import Product, Cart, Order, User

admin.site.register(Product)
admin.site.register(Cart)
admin.site.register(Order)
admin.site.register(User)
# Register your models here.
