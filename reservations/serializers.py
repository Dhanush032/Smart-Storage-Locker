from rest_framework import serializers
from django.utils import timezone
from .models import Reservation
from lockers.models import Locker
from lockers.serializers import LockerSerializer
from accounts.serializers import UserSerializer

class ReservationCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = ['locker', 'reserved_until']

    def validate_locker(self, value):
        if value.status != 'available':
            raise serializers.ValidationError("Locker is not available for reservation.")
        
        active_reservations = Reservation.objects.filter(
            locker=value, 
            status='active'
        )
        if active_reservations.exists():
            raise serializers.ValidationError("Locker is already reserved.")
        
        return value

    def validate_reserved_until(self, value):
        if value <= timezone.now():
            raise serializers.ValidationError("Reservation time must be in the future.")
        return value

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)

class ReservationSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    locker = LockerSerializer(read_only=True)

    class Meta:
        model = Reservation
        fields = ['id', 'user', 'locker', 'reserved_until', 'status', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

class ReservationListSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    locker_number = serializers.CharField(source='locker.locker_number', read_only=True)
    locker_location = serializers.CharField(source='locker.location', read_only=True)

    class Meta:
        model = Reservation
        fields = [
            'id', 'user_name', 'user_email', 'locker_number', 'locker_location',
            'reserved_until', 'status', 'created_at', 'updated_at'
        ]