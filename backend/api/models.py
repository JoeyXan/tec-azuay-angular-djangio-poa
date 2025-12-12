from django.db import models

class POAInstitucional(models.Model):
    """Planificación Operativa Anual Institucional"""
    objetivo = models.TextField(verbose_name="Objetivo Operativo")
    estado = models.BooleanField(default=True, verbose_name="Estado Activo")
    prioridad = models.CharField(max_length=20, choices=[
        ('Alta', 'Alta'),
        ('Media', 'Media'),
        ('Baja', 'Baja')
    ], default='Media')
    fecha_entrega = models.DateField(verbose_name="Fecha de Entrega")
    tarea = models.TextField(verbose_name="Tarea/Actividad")
    docente_responsable = models.CharField(max_length=200, verbose_name="Responsable")
    descripcion = models.TextField(blank=True, null=True, verbose_name="Descripción")
    entregable = models.TextField(verbose_name="Entregable")
    porcentaje_ejecutado = models.DecimalField(max_digits=5, decimal_places=2, default=0, verbose_name="% Ejecutado")
    costos_fijos = models.DecimalField(max_digits=10, decimal_places=2, default=0, verbose_name="Costos Fijos")
    horas_estimadas = models.IntegerField(default=0, verbose_name="Horas Estimadas")
    horas_actuales = models.IntegerField(default=0, verbose_name="Horas Actuales")
    observacion = models.TextField(blank=True, null=True, verbose_name="Observación")
    año = models.IntegerField(verbose_name="Año")
    
    class Meta:
        db_table = 'poa_institucional'
        verbose_name = 'POA Institucional'
        verbose_name_plural = 'POAs Institucionales'
        ordering = ['-año', 'fecha_entrega']
    
    def __str__(self):
        return f"{self.tarea} - {self.año}"
    
    @property
    def color_estado(self):
        if self.porcentaje_ejecutado >= 80:
            return 'VERDE'
        elif self.porcentaje_ejecutado >= 60:
            return 'AMARILLO'
        elif self.porcentaje_ejecutado >= 40:
            return 'NARANJA'
        else:
            return 'ROJO'


class Proyecto(models.Model):
    """Proyectos Institucionales"""
    nombre = models.TextField(verbose_name="Nombre del Proyecto")
    descripcion = models.TextField(verbose_name="Descripción")
    responsable = models.CharField(max_length=300, verbose_name="Responsable")
    porcentaje_ejecutado = models.DecimalField(max_digits=5, decimal_places=2, default=0, verbose_name="% Ejecutado")
    observacion = models.TextField(blank=True, null=True, verbose_name="Observación")
    indicadores = models.CharField(max_length=20, choices=[
        ('VERDE', 'Verde'),
        ('AMARILLO', 'Amarillo'),
        ('NARANJA', 'Naranja'),
        ('ROJO', 'Rojo')
    ], default='VERDE', verbose_name="Estado")
    numero_indicadores = models.IntegerField(default=0, verbose_name="N° Indicadores")
    año = models.IntegerField(verbose_name="Año")
    
    class Meta:
        db_table = 'proyectos'
        verbose_name = 'Proyecto'
        verbose_name_plural = 'Proyectos'
        ordering = ['-año', 'nombre']
    
    def __str__(self):
        return f"{self.nombre} - {self.año}"


class PEDI(models.Model):
    """Plan Estratégico de Desarrollo Institucional 2023-2028"""
    area = models.CharField(max_length=50, choices=[
        ('DOCENCIA', 'Docencia'),
        ('INVESTIGACIÓN', 'Investigación'),
        ('VINCULACIÓN', 'Vinculación'),
        ('GESTIÓN', 'Gestión')
    ], verbose_name="Área")
    numero_estrategia = models.IntegerField(verbose_name="N° Estrategia")
    estrategia_general = models.TextField(verbose_name="Estrategia General")
    estrategia_especifica = models.TextField(verbose_name="Estrategia Específica")
    año = models.IntegerField(verbose_name="Año")
    valor = models.DecimalField(max_digits=5, decimal_places=2, default=0, verbose_name="Valor/Cumplimiento")
    
    class Meta:
        db_table = 'pedi'
        verbose_name = 'PEDI'
        verbose_name_plural = 'PEDI 2023-2028'
        ordering = ['año', 'area', 'numero_estrategia']
    
    def __str__(self):
        return f"{self.area} - Estrategia {self.numero_estrategia} ({self.año})"


class Unidad(models.Model):
    """Unidades Administrativas y Académicas"""
    nombre = models.CharField(max_length=300, verbose_name="Nombre de la Unidad")
    tipo = models.CharField(max_length=20, choices=[
        ('ADMINISTRATIVA', 'Administrativa'),
        ('ACADÉMICA', 'Académica')
    ], verbose_name="Tipo")
    
    class Meta:
        db_table = 'unidades'
        verbose_name = 'Unidad'
        verbose_name_plural = 'Unidades'
        ordering = ['tipo', 'nombre']
    
    def __str__(self):
        return f"{self.nombre} ({self.tipo})"


class IndicadorCarrera(models.Model):
    """Indicadores de cumplimiento por carrera"""
    año = models.IntegerField(verbose_name="Año")
    carrera = models.CharField(max_length=200, verbose_name="Carrera")
    indicador = models.CharField(max_length=20, choices=[
        ('VERDE', 'Verde'),
        ('AMARILLO', 'Amarillo'),
        ('NARANJA', 'Naranja'),
        ('ROJO', 'Rojo')
    ], verbose_name="Estado")
    numero_indicadores = models.IntegerField(default=0, verbose_name="N° Indicadores")
    porcentaje = models.DecimalField(max_digits=5, decimal_places=2, default=0, verbose_name="Porcentaje")
    
    class Meta:
        db_table = 'indicadores_carrera'
        verbose_name = 'Indicador de Carrera'
        verbose_name_plural = 'Indicadores de Carreras'
        ordering = ['-año', 'carrera']
    
    def __str__(self):
        return f"{self.carrera} - {self.indicador} ({self.año})"
