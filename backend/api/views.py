from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import POAInstitucional, Proyecto, PEDI, Unidad, IndicadorCarrera
from .serializers import (
    POAInstitucionalSerializer, ProyectoSerializer, PEDISerializer,
    UnidadSerializer, IndicadorCarreraSerializer
)


class POAInstitucionalViewSet(viewsets.ModelViewSet):
    queryset = POAInstitucional.objects.all()
    serializer_class = POAInstitucionalSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['año', 'prioridad', 'estado', 'docente_responsable']
    search_fields = ['objetivo', 'tarea', 'docente_responsable', 'observacion']
    ordering_fields = ['año', 'fecha_entrega', 'porcentaje_ejecutado']
    ordering = ['-año', 'fecha_entrega']


class ProyectoViewSet(viewsets.ModelViewSet):
    queryset = Proyecto.objects.all()
    serializer_class = ProyectoSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['año', 'indicadores', 'responsable']
    search_fields = ['nombre', 'descripcion', 'responsable']
    ordering_fields = ['año', 'porcentaje_ejecutado']
    ordering = ['-año', 'nombre']


class PEDIViewSet(viewsets.ModelViewSet):
    queryset = PEDI.objects.all()
    serializer_class = PEDISerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['año', 'area', 'numero_estrategia']
    search_fields = ['estrategia_general', 'estrategia_especifica']
    ordering_fields = ['año', 'area']
    ordering = ['año', 'area', 'numero_estrategia']


class UnidadViewSet(viewsets.ModelViewSet):
    queryset = Unidad.objects.all()
    serializer_class = UnidadSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['tipo']
    search_fields = ['nombre']
    ordering = ['tipo', 'nombre']


class IndicadorCarreraViewSet(viewsets.ModelViewSet):
    queryset = IndicadorCarrera.objects.all()
    serializer_class = IndicadorCarreraSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['año', 'carrera', 'indicador']
    search_fields = ['carrera']
    ordering_fields = ['año', 'porcentaje']
    ordering = ['-año', 'carrera']
