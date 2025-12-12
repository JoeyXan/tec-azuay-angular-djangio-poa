from rest_framework import serializers
from .models import POAInstitucional, Proyecto, PEDI, Unidad, IndicadorCarrera


class POAInstitucionalSerializer(serializers.ModelSerializer):
    color_estado = serializers.ReadOnlyField()
    
    class Meta:
        model = POAInstitucional
        fields = '__all__'


class ProyectoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Proyecto
        fields = '__all__'


class PEDISerializer(serializers.ModelSerializer):
    class Meta:
        model = PEDI
        fields = '__all__'


class UnidadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Unidad
        fields = '__all__'


class IndicadorCarreraSerializer(serializers.ModelSerializer):
    class Meta:
        model = IndicadorCarrera
        fields = '__all__'
