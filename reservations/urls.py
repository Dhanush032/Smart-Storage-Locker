from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ReservationViewSet
from rest_framework import viewsets
from .models import Reservation
from .serializers import ReservationSerializer

class ReservationViewSet(viewsets.ModelViewSet):
    queryset = Reservation.objects.all()   
    serializer_class = ReservationSerializer

router = DefaultRouter()
router.register(r'', ReservationViewSet,)



urlpatterns = [
    path('', include(router.urls)),
]




