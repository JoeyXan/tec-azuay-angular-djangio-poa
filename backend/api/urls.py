from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    POAInstitucionalViewSet, ProyectoViewSet, PEDIViewSet,
    UnidadViewSet, IndicadorCarreraViewSet
)

router = DefaultRouter()
router.register(r'poa', POAInstitucionalViewSet, basename='poa')
router.register(r'proyectos', ProyectoViewSet, basename='proyectos')
router.register(r'pedi', PEDIViewSet, basename='pedi')
router.register(r'unidades', UnidadViewSet, basename='unidades')
router.register(r'indicadores-carrera', IndicadorCarreraViewSet, basename='indicadores-carrera')

urlpatterns = [
    path('', include(router.urls)),
]
