from django.contrib import admin
from .models import POAInstitucional, Proyecto, PEDI, Unidad, IndicadorCarrera


@admin.register(POAInstitucional)
class POAInstitucionalAdmin(admin.ModelAdmin):
    list_display = ['tarea', 'docente_responsable', 'porcentaje_ejecutado', 'prioridad', 'año', 'color_estado']
    list_filter = ['año', 'prioridad', 'estado']
    search_fields = ['objetivo', 'tarea', 'docente_responsable']
    date_hierarchy = 'fecha_entrega'
    ordering = ['-año', 'fecha_entrega']
    
    fieldsets = (
        ('Información General', {
            'fields': ('objetivo', 'tarea', 'año', 'prioridad', 'estado')
        }),
        ('Responsable y Fechas', {
            'fields': ('docente_responsable', 'fecha_entrega')
        }),
        ('Detalles', {
            'fields': ('descripcion', 'entregable')
        }),
        ('Avance', {
            'fields': ('porcentaje_ejecutado', 'horas_estimadas', 'horas_actuales', 'costos_fijos')
        }),
        ('Observaciones', {
            'fields': ('observacion',)
        }),
    )


@admin.register(Proyecto)
class ProyectoAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'responsable', 'porcentaje_ejecutado', 'indicadores', 'año']
    list_filter = ['año', 'indicadores']
    search_fields = ['nombre', 'descripcion', 'responsable']
    ordering = ['-año', 'nombre']


@admin.register(PEDI)
class PEDIAdmin(admin.ModelAdmin):
    list_display = ['area', 'numero_estrategia', 'año', 'valor']
    list_filter = ['año', 'area']
    search_fields = ['estrategia_general', 'estrategia_especifica']
    ordering = ['año', 'area', 'numero_estrategia']


@admin.register(Unidad)
class UnidadAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'tipo']
    list_filter = ['tipo']
    search_fields = ['nombre']
    ordering = ['tipo', 'nombre']


@admin.register(IndicadorCarrera)
class IndicadorCarreraAdmin(admin.ModelAdmin):
    list_display = ['carrera', 'indicador', 'numero_indicadores', 'porcentaje', 'año']
    list_filter = ['año', 'indicador', 'carrera']
    search_fields = ['carrera']
    ordering = ['-año', 'carrera']
