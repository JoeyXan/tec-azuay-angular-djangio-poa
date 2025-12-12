from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]

admin.site.site_header = "TEC AZUAY - Administración"
admin.site.site_title = "TEC AZUAY Admin"
admin.site.index_title = "Sistema de Seguimiento Institucional"
