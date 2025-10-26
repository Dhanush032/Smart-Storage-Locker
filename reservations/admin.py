from django.contrib import admin
from .models import Reservation

@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = ('user', 'locker', 'reserved_until', 'status', 'created_at')
    list_filter = ('status', 'created_at', 'reserved_until')
    search_fields = ('user__email', 'user__name', 'locker__locker_number')
    ordering = ('-created_at',)
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('user', 'locker')