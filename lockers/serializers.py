from rest_framework import serializers
from .models import Locker

class LockerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Locker
        fields = ['id', 'locker_number', 'location', 'status', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_locker_number(self, value):
        if self.instance:
            # Update case - exclude current instance from uniqueness check
            if Locker.objects.filter(locker_number=value).exclude(id=self.instance.id).exists():
                raise serializers.ValidationError("Locker number already exists.")
        else:
            # Create case
            if Locker.objects.filter(locker_number=value).exists():
                raise serializers.ValidationError("Locker number already exists.")
        return value

class LockerCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Locker
        fields = ['locker_number', 'location', 'status']