from django.db import models
from django.conf import settings
from lockers.models import Locker

class Reservation(models.Model):
    STATUS_CHOICES = (
        ('active', 'Active'),
        ('released', 'Released'),
        ('expired', 'Expired'),
    )
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reservations')
    locker = models.ForeignKey(Locker, on_delete=models.CASCADE, related_name='reservations')
    reserved_until = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.email} - {self.locker.locker_number}"

    class Meta:
        db_table = 'reservations'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if self.status == 'active':
            self.locker.status = 'reserved'
            self.locker.save()
        elif self.status in ['released', 'expired']:
            active_reservations = Reservation.objects.filter(
                locker=self.locker, 
                status='active'
            ).exclude(id=self.id if self.id else None)
            
            if not active_reservations.exists():
                self.locker.status = 'available'
                self.locker.save()
        
        super().save(*args, **kwargs)