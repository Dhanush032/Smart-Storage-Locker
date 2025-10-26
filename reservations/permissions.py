from rest_framework import permissions

class IsOwnerOrAdmin(permissions.BasePermission):
    """
    Custom permission to only allow owners of a reservation or admins to access it.
    """

    def has_object_permission(self, request, obj):
        return obj.user == request.user or request.user.role == 'admin'