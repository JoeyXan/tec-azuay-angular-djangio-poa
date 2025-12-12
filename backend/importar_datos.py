#!/usr/bin/env python
"""
Script para importar datos desde los CSVs del Power BI a la base de datos Django
"""
import os
import sys
import django
import pandas as pd
from datetime import datetime

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from api.models import POAInstitucional, Proyecto, PEDI, Unidad, IndicadorCarrera

def limpiar_datos():
    """Eliminar todos los datos existentes"""
    print("🗑️  Limpiando datos existentes...")
    POAInstitucional.objects.all().delete()
    Proyecto.objects.all().delete()
    PEDI.objects.all().delete()
    Unidad.objects.all().delete()
    IndicadorCarrera.objects.all().delete()
    print("✅ Datos limpiados\n")

def importar_poa(ruta_csv):
    """Importar POA Institucional"""
    print(f"📊 Importando POA desde {ruta_csv}...")
    
    try:
        df = pd.read_csv(ruta_csv, sep=';', encoding='latin-1')
        
        contador = 0
        for _, row in df.iterrows():
            try:
                # Convertir fecha
                fecha_str = str(row['Fecha de entrega'])
                if 'T' in fecha_str:
                    fecha = datetime.strptime(fecha_str.split('T')[0], '%Y-%m-%d').date()
                else:
                    fecha = datetime.strptime(fecha_str.split(' ')[0], '%Y-%m-%d').date()
                
                POAInstitucional.objects.create(
                    objetivo=str(row['Objetivo'])[:500],
                    estado=bool(row['Estado']) if pd.notna(row['Estado']) else True,
                    prioridad=str(row['Prioridad']) if pd.notna(row['Prioridad']) else 'Media',
                    fecha_entrega=fecha,
                    tarea=str(row['Tarea']),
                    docente_responsable=str(row['DocenteResponsable']),
                    descripcion=str(row['Descripción']) if pd.notna(row['Descripción']) else '',
                    entregable=str(row['Entregable']),
                    porcentaje_ejecutado=float(row['% Ejecutado']) if pd.notna(row['% Ejecutado']) else 0,
                    costos_fijos=float(row['Costos fijos']) if pd.notna(row['Costos fijos']) else 0,
                    horas_estimadas=int(row['Horas estimadas']) if pd.notna(row['Horas estimadas']) else 0,
                    horas_actuales=int(row['Horas actuales']) if pd.notna(row['Horas actuales']) else 0,
                    observacion=str(row['Observación']) if pd.notna(row['Observación']) else '',
                    año=int(row['año'])
                )
                contador += 1
            except Exception as e:
                print(f"  ⚠️  Error en fila: {e}")
                continue
        
        print(f"✅ Importados {contador} registros de POA\n")
    except Exception as e:
        print(f"❌ Error al importar POA: {e}\n")

def importar_proyectos(ruta_csv):
    """Importar Proyectos"""
    print(f"📊 Importando Proyectos desde {ruta_csv}...")
    
    try:
        df = pd.read_csv(ruta_csv, sep=';', encoding='latin-1')
        
        contador = 0
        for _, row in df.iterrows():
            try:
                Proyecto.objects.create(
                    nombre=str(row['Nombre del proyecto']),
                    descripcion=str(row['Descripción']) if pd.notna(row['Descripción']) else '',
                    responsable=str(row['Responsable']),
                    porcentaje_ejecutado=float(row['% Ejecutado']) * 100 if pd.notna(row['% Ejecutado']) else 0,
                    observacion=str(row['Observación']) if pd.notna(row['Observación']) else '',
                    indicadores=str(row['INDICADORES']) if pd.notna(row['INDICADORES']) else 'VERDE',
                    numero_indicadores=int(row['N° IND']) if pd.notna(row['N° IND']) else 0,
                    año=int(row['año'])
                )
                contador += 1
            except Exception as e:
                print(f"  ⚠️  Error en fila: {e}")
                continue
        
        print(f"✅ Importados {contador} proyectos\n")
    except Exception as e:
        print(f"❌ Error al importar proyectos: {e}\n")

def importar_pedi(ruta_csv):
    """Importar PEDI"""
    print(f"📊 Importando PEDI desde {ruta_csv}...")
    
    try:
        df = pd.read_csv(ruta_csv, sep=';', encoding='latin-1')
        
        contador = 0
        for _, row in df.iterrows():
            try:
                PEDI.objects.create(
                    area=str(row['ÁREA']).upper(),
                    numero_estrategia=int(row['NÚMERO_ESTRATEGIA']),
                    estrategia_general=str(row['ESTRATEGIA GENERAL']),
                    estrategia_especifica=str(row['ESTRATEGIA ESPECIFICA']),
                    año=int(row['AÑO']),
                    valor=float(row['VALOR']) if pd.notna(row['VALOR']) else 0
                )
                contador += 1
            except Exception as e:
                print(f"  ⚠️  Error en fila: {e}")
                continue
        
        print(f"✅ Importados {contador} registros de PEDI\n")
    except Exception as e:
        print(f"❌ Error al importar PEDI: {e}\n")

def importar_unidades(ruta_csv):
    """Importar Unidades"""
    print(f"📊 Importando Unidades desde {ruta_csv}...")
    
    try:
        df = pd.read_csv(ruta_csv, sep=';', encoding='latin-1')
        
        contador = 0
        for _, row in df.iterrows():
            try:
                nombre = str(row['unidad'])
                # Determinar tipo basado en el nombre
                tipo = 'ACADÉMICA' if any(x in nombre.upper() for x in ['CARRERA', 'ACADÉMICA', 'DOCENCIA']) else 'ADMINISTRATIVA'
                
                Unidad.objects.create(
                    nombre=nombre,
                    tipo=tipo
                )
                contador += 1
            except Exception as e:
                print(f"  ⚠️  Error en fila: {e}")
                continue
        
        print(f"✅ Importadas {contador} unidades\n")
    except Exception as e:
        print(f"❌ Error al importar unidades: {e}\n")

def importar_indicadores_carrera(ruta_csv):
    """Importar Indicadores de Carrera"""
    print(f"📊 Importando Indicadores de Carrera desde {ruta_csv}...")
    
    try:
        df = pd.read_csv(ruta_csv, sep=';', encoding='latin-1')
        
        contador = 0
        for _, row in df.iterrows():
            try:
                IndicadorCarrera.objects.create(
                    año=int(row['año']),
                    carrera=str(row['Carrera ']).strip(),
                    indicador=str(row['INDICADORES']).upper(),
                    numero_indicadores=int(row['N° IND']) if pd.notna(row['N° IND']) else 0,
                    porcentaje=float(row['%']) if pd.notna(row['%']) else 0
                )
                contador += 1
            except Exception as e:
                print(f"  ⚠️  Error en fila: {e}")
                continue
        
        print(f"✅ Importados {contador} indicadores de carrera\n")
    except Exception as e:
        print(f"❌ Error al importar indicadores: {e}\n")

def main():
    print("="*60)
    print("IMPORTACIÓN DE DATOS DEL POWER BI")
    print("="*60)
    print()
    
    # Directorio donde están los CSVs
    csv_dir = '/home/ubuntu/upload'
    
    # Limpiar datos existentes
    limpiar_datos()
    
    # Importar cada tipo de datos
    importar_poa(f'{csv_dir}/poa_institucional.csv')
    importar_proyectos(f'{csv_dir}/proyectos.csv')
    importar_pedi(f'{csv_dir}/pedi.csv')
    importar_unidades(f'{csv_dir}/unidades.csv')
    importar_indicadores_carrera(f'{csv_dir}/indicadores_poa_2024.csv')
    
    print("="*60)
    print("✅ IMPORTACIÓN COMPLETADA")
    print("="*60)
    print()
    print("Resumen:")
    print(f"  - POAs: {POAInstitucional.objects.count()}")
    print(f"  - Proyectos: {Proyecto.objects.count()}")
    print(f"  - PEDI: {PEDI.objects.count()}")
    print(f"  - Unidades: {Unidad.objects.count()}")
    print(f"  - Indicadores Carrera: {IndicadorCarrera.objects.count()}")
    print()

if __name__ == '__main__':
    main()
