# Estructura de Datos Reales del Power BI

## Análisis Completo de los CSVs

### 1. POA Institucional (137 registros)

**Archivo**: `poa_institucional.csv`

**Columnas**:
- `Objetivo` - Objetivo operativo (texto largo)
- `Estado` - TRUE/FALSE (booleano)
- `Prioridad` - Alta/Media/Baja
- `Fecha de entrega` - Fecha en formato datetime
- `Tarea` - Nombre de la tarea/actividad
- `DocenteResponsable` - Responsable de la tarea
- `Descripción` - Descripción detallada
- `Entregable` - Producto esperado
- `% Ejecutado` - Porcentaje de avance (0-100)
- `Costos fijos` - Costos asociados
- `Horas estimadas` - Horas planificadas
- `Horas actuales` - Horas ejecutadas
- `Observación` - Observaciones y comentarios
- `año` - Año del POA (2024, 2025)

**Ejemplo de registro**:
```
Objetivo: Ejecutar procesos para fortalecer la vinculación...
Estado: TRUE
Prioridad: Alta
Tarea: Gestión de convenios institucionales
Responsable: Jefe de la Unidad de Relaciones Interinstitucionales
% Ejecutado: 0
Observación: Sin observaciones
```

### 2. Proyectos Institucionales (15 registros)

**Archivo**: `proyectos.csv`

**Columnas**:
- `Nombre del proyecto` - Nombre completo del proyecto
- `Descripción` - Descripción del proyecto
- `Responsable` - Unidad o persona responsable
- `% Ejecutado` - Porcentaje de avance (0-1 decimal)
- `Observación` - Observaciones
- `INDICADORES` - Estado (VERDE, AMARILLO, NARANJA, ROJO)
- `N° IND` - Número de indicadores
- `%` - Porcentaje adicional
- `Descripción_1` - Descripción adicional
- `año` - Año del proyecto

**Ejemplo de registro**:
```
Nombre: Proyecto 1: Servicio Integral de Bienestar Institucional
Descripción: Proyecto que busca generar una serie de servicios...
Responsable: Rectorado y Vicerrectorado
% Ejecutado: 1 (100%)
INDICADORES: VERDE
```

### 3. PEDI 2023-2028 (138 registros)

**Archivo**: `pedi.csv`

**Columnas**:
- `ÁREA` - Área estratégica (DOCENCIA, INVESTIGACIÓN, VINCULACIÓN, GESTIÓN)
- `NÚMERO_ESTRATEGIA` - Número de la estrategia
- `ESTRATEGIA GENERAL` - Estrategia de nivel superior
- `ESTRATEGIA ESPECIFICA` - Estrategia detallada
- `AÑO` - Año de ejecución (2023-2028)
- `VALOR` - Valor o porcentaje de cumplimiento

**Ejemplo de registro**:
```
ÁREA: DOCENCIA
NÚMERO_ESTRATEGIA: 1
ESTRATEGIA GENERAL: Fortalecer la planta docente...
ESTRATEGIA ESPECIFICA: Establecer acuerdos de intercambio...
AÑO: 2023
VALOR: 0
```

### 4. Unidades (28 registros)

**Archivo**: `unidades.csv`

**Columnas**:
- `id` - Identificador numérico
- `unidad` - Nombre de la unidad

**Unidades identificadas**:
1. UNIDAD DE TALENTO HUMANO
2. UNIDAD DE BIBLIOTECA
3. (... 26 más)

### 5. Resumen POA 2024

**Archivo**: `resumen_poa_2024.csv`

Contiene resúmenes agregados por carrera/unidad con totales de cumplimiento.

### 6. Indicadores POA 2024 (165 registros)

**Archivo**: `indicadores_poa_2024.csv`

**Columnas**:
- `año` - Año
- `Carrera` - Nombre de la carrera
- `INDICADORES` - Estado (VERDE, AMARILLO, ROJO)
- `N° IND` - Cantidad de indicadores en ese estado
- `%` - Porcentaje

**Ejemplo**:
```
año: 2024
Carrera: Entrenamiento Deportivo
INDICADORES: VERDE
N° IND: 33
% : 86.84%
```

### 7. Actividades POA 2024

**Archivo**: `actividades_poa_2024.csv`

Contiene el detalle de todas las actividades asociadas a cada POA.

### 8. Unidades Administrativas

**Archivos**:
- `unida_administrativas_resumen.csv`
- `unida_administrativ_indicadores.csv`
- `unida_administrativ_actividades.csv`

Estructura similar a POA pero específica para unidades administrativas.

### 9. Unidades Académicas

**Archivos**:
- `unidades_academi_resumen.csv`
- `unidades_academi_indicadores.csv`
- `unidades_academi_actividades.csv`

Estructura similar a POA pero específica para unidades académicas.

---

## Esquema de Base de Datos Propuesto

Basándome en los datos reales, el esquema debe ser:

### Tabla: `poa_institucional`
```sql
CREATE TABLE poa_institucional (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    objetivo TEXT,
    estado BOOLEAN,
    prioridad VARCHAR(20),
    fecha_entrega DATE,
    tarea TEXT,
    docente_responsable TEXT,
    descripcion TEXT,
    entregable TEXT,
    porcentaje_ejecutado DECIMAL(5,2),
    costos_fijos DECIMAL(10,2),
    horas_estimadas INTEGER,
    horas_actuales INTEGER,
    observacion TEXT,
    año INTEGER
);
```

### Tabla: `proyectos`
```sql
CREATE TABLE proyectos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    descripcion TEXT,
    responsable TEXT,
    porcentaje_ejecutado DECIMAL(5,2),
    observacion TEXT,
    indicadores VARCHAR(20),  -- VERDE, AMARILLO, NARANJA, ROJO
    numero_indicadores INTEGER,
    año INTEGER
);
```

### Tabla: `pedi`
```sql
CREATE TABLE pedi (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    area VARCHAR(50),  -- DOCENCIA, INVESTIGACIÓN, VINCULACIÓN, GESTIÓN
    numero_estrategia INTEGER,
    estrategia_general TEXT,
    estrategia_especifica TEXT,
    año INTEGER,
    valor DECIMAL(5,2)
);
```

### Tabla: `unidades`
```sql
CREATE TABLE unidades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    tipo VARCHAR(20)  -- ADMINISTRATIVA, ACADÉMICA
);
```

### Tabla: `indicadores_carrera`
```sql
CREATE TABLE indicadores_carrera (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    año INTEGER,
    carrera TEXT,
    indicador VARCHAR(20),  -- VERDE, AMARILLO, NARANJA, ROJO
    numero_indicadores INTEGER,
    porcentaje DECIMAL(5,2)
);
```

---

## Códigos de Color

El sistema usa estos estados:

| Color | Código | Uso |
|-------|--------|-----|
| 🟢 VERDE | `VERDE` | Cumplimiento satisfactorio |
| 🟡 AMARILLO | `AMARILLO` | Requiere atención |
| 🟠 NARANJA | `NARANJA` | Requiere acción urgente |
| 🔴 ROJO | `ROJO` | Incumplimiento crítico |

---

## Dashboards a Crear

### 1. Dashboard POA Institucional
- **Filtros**: Año, Prioridad, Responsable, Estado
- **KPIs**: Total tareas, % Promedio ejecutado, Tareas completadas
- **Gráficos**:
  - Barras: Cumplimiento por responsable
  - Pastel: Distribución por prioridad
  - Tabla: Lista de tareas con % ejecutado

### 2. Dashboard Proyectos
- **Filtros**: Año, Responsable, Estado
- **KPIs**: Total proyectos, % Promedio, Proyectos en verde
- **Gráficos**:
  - Barras: Avance por proyecto
  - Pastel: Distribución por estado
  - Tabla: Lista de proyectos

### 3. Dashboard PEDI
- **Filtros**: Área, Año
- **KPIs**: Total estrategias, Áreas cubiertas
- **Gráficos**:
  - Barras: Estrategias por área
  - Línea: Evolución temporal 2023-2028
  - Tabla: Estrategias por año

### 4. Dashboard Carreras
- **Filtros**: Carrera, Año
- **KPIs**: Total carreras, Indicadores verdes
- **Gráficos**:
  - Barras: Indicadores por carrera
  - Pastel: Distribución de estados
  - Tabla: Resumen por carrera

### 5. Dashboard Unidades Administrativas
Similar a POA pero filtrado por unidades administrativas.

### 6. Dashboard Unidades Académicas
Similar a POA pero filtrado por unidades académicas.

---

**Próximo paso**: Crear los modelos Django basados en esta estructura real.
