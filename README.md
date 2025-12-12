# Sistema de Seguimiento Institucional TEC AZUAY

## 📊 Descripción

Sistema web moderno para gestionar y visualizar el seguimiento de:
- **POA** (Planificación Operativa Anual)
- **PEDI** (Plan Estratégico de Desarrollo Institucional 2023-2028)
- **Proyectos Institucionales**
- **Carreras Académicas**
- **Unidades Administrativas y Académicas**

Reemplaza el sistema anterior basado en Power BI con una solución web completa, accesible desde cualquier navegador.

---

## 🛠️ Tecnologías

### Backend
- **Django 5.2** - Framework web de Python
- **Django REST Framework** - API REST
- **SQLite** - Base de datos (archivo único, fácil de respaldar)
- **Python 3.11+**

### Frontend
- **Angular 17** - Framework de TypeScript
- **TailwindCSS** - Estilos modernos
- **Chart.js / Recharts** - Gráficos interactivos
- **Node.js 18+**

---

## 📁 Estructura del Proyecto

```
tec-azuay-windows/
├── backend/                    # Django Backend
│   ├── api/                    # Aplicación principal
│   │   ├── models.py           # Modelos de base de datos
│   │   ├── serializers.py      # Serializers para API REST
│   │   ├── views.py            # ViewSets de la API
│   │   ├── admin.py            # Panel de administración
│   │   └── urls.py             # Rutas de la API
│   ├── config/                 # Configuración de Django
│   ├── db.sqlite3              # Base de datos (se crea al migrar)
│   ├── manage.py               # Comando de Django
│   ├── importar_datos.py       # Script para importar CSVs
│   └── requirements.txt        # Dependencias de Python
│
├── frontend/                   # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/     # Componentes reutilizables
│   │   │   ├── services/       # Servicios (API calls)
│   │   │   └── pages/          # Páginas/Vistas
│   │   ├── assets/             # Imágenes, logos
│   │   └── styles.scss         # Estilos globales
│   ├── package.json            # Dependencias de Node.js
│   └── angular.json            # Configuración de Angular
│
├── docs/                       # Documentación
│   ├── DONDE_ESTA_LA_BASE_DE_DATOS.md
│   ├── QUE_HACER_CUANDO_LLEGA_UN_POA.md
│   └── ESTRUCTURA_DATOS_REALES.md
│
├── INSTALACION_WINDOWS.md      # Guía de instalación
└── README.md                   # Este archivo
```

---

## 🚀 Instalación Rápida

### Requisitos
- Python 3.11+
- Node.js 18+
- Windows 10/11

### Pasos

1. **Instalar Backend**:
   ```powershell
   cd backend
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   pip install django djangorestframework django-cors-headers django-filter pandas
   python manage.py migrate
   python manage.py createsuperuser
   python manage.py runserver
   ```

2. **Instalar Frontend** (en otra ventana):
   ```powershell
   cd frontend
   npm install
   npm start
   ```

3. **Abrir en el navegador**:
   - Frontend: `http://localhost:4200`
   - Admin: `http://localhost:8000/admin`

**Para instrucciones detalladas, ver `INSTALACION_WINDOWS.md`**

---

## 📊 Módulos del Sistema

### 1. POA Institucional
- Visualización de objetivos operativos
- Seguimiento de tareas y actividades
- Porcentajes de ejecución
- Filtros por año, prioridad, responsable
- Estados: Verde, Amarillo, Naranja, Rojo

### 2. Proyectos Institucionales
- 15 proyectos principales
- Indicadores de cumplimiento
- Responsables y observaciones
- Gráficos de avance

### 3. PEDI 2023-2028
- Plan Estratégico de Desarrollo
- 4 áreas: Docencia, Investigación, Vinculación, Gestión
- Estrategias generales y específicas
- Seguimiento anual 2023-2028

### 4. Carreras Académicas
- Indicadores por carrera
- Cumplimiento de objetivos
- Distribución por estados

### 5. Unidades Administrativas
- 28 unidades
- Seguimiento de actividades
- Resúmenes de cumplimiento

### 6. Unidades Académicas
- Seguimiento académico
- Indicadores de calidad
- Cumplimiento de metas

---

## 🎨 Características

✅ **Diseño Moderno** - Interfaz oscura profesional con logo institucional
✅ **Responsive** - Funciona en desktop, tablet y móvil
✅ **Filtros Dinámicos** - Filtrar por año, unidad, responsable, estado
✅ **Gráficos Interactivos** - Barras, pastel, medidores gauge
✅ **Búsqueda** - Buscar en todas las tablas
✅ **Exportación** - Exportar datos a Excel/PDF (próximamente)
✅ **Panel de Administración** - Django Admin para gestión de datos
✅ **API REST** - Endpoints para integración con otros sistemas
✅ **Sin Dependencias Externas** - SQLite, no requiere MySQL/PostgreSQL

---

## 📖 Documentación

### Para Usuarios
- `INSTALACION_WINDOWS.md` - Cómo instalar en Windows
- `docs/DONDE_ESTA_LA_BASE_DE_DATOS.md` - Ubicación y gestión de la BD
- `docs/QUE_HACER_CUANDO_LLEGA_UN_POA.md` - Flujo de trabajo

### Para Desarrolladores
- `docs/ESTRUCTURA_DATOS_REALES.md` - Esquema de base de datos
- API REST: `http://localhost:8000/api/`
  - `/api/poa/` - POAs Institucionales
  - `/api/proyectos/` - Proyectos
  - `/api/pedi/` - PEDI
  - `/api/unidades/` - Unidades
  - `/api/indicadores-carrera/` - Indicadores de Carreras

---

## 🔧 Gestión de Datos

### Agregar Datos Manualmente

1. Ir a `http://localhost:8000/admin`
2. Iniciar sesión
3. Seleccionar el módulo (POA, Proyectos, etc.)
4. Hacer clic en "Agregar"
5. Llenar el formulario
6. Guardar

### Importar Datos Masivamente

1. Colocar archivos CSV en `backend/data/`
2. Ejecutar:
   ```powershell
   python importar_datos.py
   ```

### Hacer Respaldo

Copiar el archivo `backend/db.sqlite3` a otra ubicación.

### Restaurar Respaldo

1. Detener el servidor Django
2. Reemplazar `db.sqlite3` con el respaldo
3. Reiniciar el servidor

---

## 🎯 Roadmap

### Fase 1 (Completada)
- ✅ Backend Django con API REST
- ✅ Modelos de base de datos
- ✅ Panel de administración
- ✅ Estructura Angular básica
- ✅ Documentación completa

### Fase 2 (En Desarrollo)
- ⏳ Dashboards Angular completos
- ⏳ Gráficos interactivos
- ⏳ Filtros avanzados
- ⏳ Exportación a Excel/PDF

### Fase 3 (Futuro)
- 📋 Autenticación de usuarios
- 📋 Roles y permisos
- 📋 Notificaciones por email
- 📋 Reportes automatizados
- 📋 Integración con otros sistemas

---

## 🤝 Contribuir

Para agregar nuevas funcionalidades:

1. Crear un nuevo modelo en `backend/api/models.py`
2. Crear migración: `python manage.py makemigrations`
3. Aplicar migración: `python manage.py migrate`
4. Agregar serializer en `serializers.py`
5. Agregar ViewSet en `views.py`
6. Registrar en `admin.py`
7. Crear componente Angular en `frontend/src/app/`

---

## 📝 Licencia

Este proyecto fue desarrollado para el **Instituto Superior Tecnológico del Azuay (TEC AZUAY)** como parte del sistema de seguimiento institucional.

---

## 👥 Contacto

**Instituto Superior Tecnológico del Azuay**
- Sitio web: [www.tecnologicoazuay.edu.ec](http://www.tecnologicoazuay.edu.ec)
- Email: info@tecnologicoazuay.edu.ec

---

**Versión**: 1.0.0  
**Fecha**: Diciembre 2024  
**Desarrollado con**: ❤️ para TEC AZUAY
