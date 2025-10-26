from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LockerViewSet

router = DefaultRouter()
router.register(r'', LockerViewSet)

urlpatterns = [
    path('', include(router.urls)),
]