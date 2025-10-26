from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db import transaction
from django.utils import timezone
from .models import Reservation
from .serializers import ReservationSerializer, ReservationCreateSerializer, ReservationListSerializer
from .permissions import IsOwnerOrAdmin

class ReservationViewSet(viewsets.ModelViewSet):
    serializer_class = ReservationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return Reservation.objects.select_related('user', 'locker').all()
        return Reservation.objects.filter(user=user).select_related('locker')

    def get_serializer_class(self):
        if self.action == 'create':
            return ReservationCreateSerializer
        elif self.action == 'list':
            return ReservationListSerializer
        return ReservationSerializer

    def get_permissions(self):
        if self.action in ['retrieve', 'update', 'partial_update', 'destroy']:
            permission_classes = [IsAuthenticated, IsOwnerOrAdmin]
        else:
            permission_classes = [IsAuthenticated]
        return [permission() for permission in permission_classes]

    @transaction.atomic
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            reservation = serializer.save()
            response_serializer = ReservationSerializer(reservation)
            return Response(response_serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['put'])
    @transaction.atomic
    def release(self, request, pk=None):
        reservation = self.get_object()
        
        if reservation.status != 'active':
            return Response(
                {'error': 'Only active reservations can be released'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        reservation.status = 'released'
        reservation.save()
        
        serializer = ReservationSerializer(reservation)
        return Response({
            'message': 'Reservation released successfully',
            'reservation': serializer.data
        })

    @action(detail=False, methods=['post'])
    def expire_reservations(self, request):
        """Admin action to expire past reservations"""
        if request.user.role != 'admin':
            return Response(
                {'error': 'Admin access required'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        expired_count = Reservation.objects.filter(
            status='active',
            reserved_until__lt=timezone.now()
        ).update(status='expired')
        
        return Response({
            'message': f'{expired_count} reservations expired successfully'
        })