# ¿Qué Hacer Cuando Te Entregan un POA?

## Escenario: Te Entregan el POA 2025

Imagina que el director te entrega un archivo Excel con el POA 2025 de la institución. ¿Qué haces?

## Paso 1: Revisar el Excel

El POA generalmente viene con estas columnas:

| Objetivo Estratégico | Objetivo Operativo | Indicador | Línea Base | Meta | Responsable | Unidad |
|---------------------|-------------------|-----------|------------|------|-------------|--------|
| Mejorar calidad académica | Incrementar titulación | % titulados | 65% | 75% | Dr. Juan Pérez | Vicerrectorado |
| Fortalecer investigación | Publicar artículos | N° publicaciones | 12 | 20 | Dra. María López | Investigación |

## Paso 2: Abrir el Panel de Administración

1. Asegúrate de que el servidor Django esté corriendo:
   ```bash
   cd backend
   python manage.py runserver
   ```

2. Abrir el navegador

3. Ir a: `http://localhost:8000/admin`

4. Iniciar sesión con tu usuario y contraseña

## Paso 3: Ingresar los Datos del POA

### Opción A: Ingreso Manual (Pocos Objetivos)

Si el POA tiene 10-20 objetivos operativos:

1. En el panel de administración, hacer clic en **"POAs"** (lado izquierdo)

2. Hacer clic en el botón verde **"Agregar POA"** (esquina superior derecha)

3. Llenar el formulario:

   **Año**: `2025`
   
   **Semestre**: Dejar vacío (o poner "Primer Semestre" si aplica)
   
   **Objetivo Estratégico**: Copiar del Excel
   ```
   Mejorar la calidad académica institucional
   ```
   
   **Objetivo Operativo**: Copiar del Excel
   ```
   Incrementar la tasa de titulación de estudiantes
   ```
   
   **Indicador**: Copiar del Excel
   ```
   Porcentaje de estudiantes titulados
   ```
   
   **Línea Base**: Copiar del Excel
   ```
   65%
   ```
   
   **Meta**: Copiar del Excel
   ```
   75%
   ```
   
   **Nombre del Responsable**: Copiar del Excel
   ```
   Dr. Juan Pérez
   ```
   
   **Unidad Responsable**: Copiar del Excel
   ```
   Vicerrectorado Académico
   ```
   
   **Porcentaje de Avance**: Poner `0` (porque es inicio de año)
   
   **Estado**: Seleccionar `verde` (por defecto)

4. Hacer clic en el botón **"GUARDAR"** (abajo a la derecha)

5. Repetir para cada objetivo operativo del POA

### Opción B: Importación Masiva (Muchos Objetivos)

Si el POA tiene más de 20 objetivos, es mejor usar un script de Python.

1. Guardar el Excel en la carpeta `backend` con el nombre `POA_2025.xlsx`

2. Crear un archivo llamado `importar_poa.py` en la carpeta `backend`:

```python
import os
import django
import pandas as pd

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from api.models import POA

# Leer el archivo Excel
df = pd.read_excel('POA_2025.xlsx')

print(f"Se encontraron {len(df)} objetivos operativos")

# Crear cada POA
for index, row in df.iterrows():
    poa = POA.objects.create(
        year=2025,
        strategic_objective=row['Objetivo Estratégico'],
        operative_objective=row['Objetivo Operativo'],
        indicator=row['Indicador'],
        baseline=str(row['Línea Base']),
        target=str(row['Meta']),
        responsible_name=row['Responsable'],
        responsible_unit=row['Unidad'],
        progress_percentage=0,
        status='verde'
    )
    print(f"✓ Creado: {poa.operative_objective[:50]}...")

print(f"\n¡Listo! Se importaron {len(df)} objetivos del POA 2025")
```

3. Instalar pandas (si no lo tienes):
   ```bash
   pip install pandas openpyxl
   ```

4. Ejecutar el script:
   ```bash
   python importar_poa.py
   ```

5. Verificar en el panel de administración que se crearon todos los POAs

## Paso 4: Verificar en el Sistema

1. Abrir el frontend Angular: `http://localhost:4200`

2. Ir al módulo "POA Institucional"

3. Verificar que aparezcan todos los objetivos operativos

4. Probar los filtros (por año, unidad, etc.)

## Escenario: Actualización Mensual de Avances

Cada mes, los responsables te reportan el avance de sus objetivos.

### Ejemplo de Reporte

```
De: Dr. Juan Pérez
Para: Ti
Asunto: Reporte de Avance - Febrero 2025

Objetivo: Incrementar la tasa de titulación
Avance actual: 68%
Observaciones: 
- Se realizaron 3 talleres de titulación con 45 participantes
- 12 estudiantes presentaron su trabajo de titulación
- Pendiente: Capacitación en normas APA para 20 estudiantes
```

### ¿Qué Hacer?

1. Ir al panel de administración: `http://localhost:8000/admin`

2. Hacer clic en **"POAs"**

3. **Buscar** el objetivo operativo (usar el cuadro de búsqueda arriba):
   ```
   Incrementar la tasa de titulación
   ```

4. Hacer clic en el objetivo para editarlo

5. Actualizar los campos:
   - **Porcentaje de Avance**: Cambiar de `0` a `68`
   - **Estado**: Cambiar a `amarillo` (porque 68% está entre 60-79%)
   - **Observaciones**: Copiar las observaciones del reporte

6. Hacer clic en **"GUARDAR"**

7. Verificar en el dashboard que el porcentaje y el color se actualizaron

### Tabla de Estados Automáticos

El sistema usa este código de colores:

| Avance | Color | Significado |
|--------|-------|-------------|
| 80% - 100% | 🟢 Verde | Cumplimiento satisfactorio |
| 60% - 79% | 🟡 Amarillo | Requiere atención |
| 40% - 59% | 🟠 Naranja | Requiere acción urgente |
| 0% - 39% | 🔴 Rojo | Incumplimiento crítico |

**Importante**: Debes cambiar el estado manualmente según el porcentaje de avance.

## Escenario: Agregar un Nuevo Proyecto

Cuando aprueban un nuevo proyecto institucional:

1. Ir al panel de administración

2. Hacer clic en **"Proyectos"** (Projects)

3. Hacer clic en **"Agregar Proyecto"**

4. Llenar el formulario:
   - **Nombre**: `Implementación de Laboratorio de Robótica`
   - **Descripción**: `Adquisición e instalación de equipos...`
   - **Fecha de inicio**: `2025-03-01`
   - **Fecha de fin**: `2025-12-31`
   - **Responsable**: `Ing. Carlos Mendoza`
   - **Presupuesto**: `25000.00`
   - **Porcentaje de avance**: `0`
   - **Estado**: `verde`

5. Guardar

6. Luego agregar las **Actividades** del proyecto:
   - Ir a **"Actividades"** (Activities)
   - Agregar cada actividad del proyecto
   - Relacionarla con el proyecto usando **"Tipo de padre"** = `project`

## Resumen: Flujo de Trabajo

```
1. Te entregan POA en Excel
   ↓
2. Abrir panel de administración Django
   ↓
3. Ingresar datos (manual o script)
   ↓
4. Verificar en el frontend Angular
   ↓
5. Cada mes: Actualizar porcentajes de avance
   ↓
6. Cambiar estados según avance (verde/amarillo/naranja/rojo)
   ↓
7. Agregar observaciones de los responsables
```

## Preguntas Frecuentes

**P: ¿Puedo editar directamente el archivo db.sqlite3?**  
R: No es recomendable. Usa el panel de administración Django.

**P: ¿Cómo elimino un POA que ingresé mal?**  
R: En el panel de administración, selecciona el POA y usa la opción "Eliminar".

**P: ¿Puedo exportar los datos a Excel?**  
R: Sí, desde el panel de administración puedes seleccionar múltiples POAs y exportarlos.

**P: ¿Los usuarios pueden actualizar sus propios avances?**  
R: Actualmente solo desde el panel de administración. Más adelante se agregará edición desde el frontend.

---

**Siguiente**: Lee `INSTALACION_WINDOWS.md` para instalar el sistema.
