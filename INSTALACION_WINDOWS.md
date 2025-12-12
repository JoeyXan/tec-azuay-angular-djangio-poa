# 🪟 Guía de Instalación en Windows

## Sistema de Seguimiento Institucional TEC AZUAY
### Angular + Django + SQLite

---

## Requisitos Previos

Antes de instalar, necesitas tener instalado:

1. **Python 3.11 o superior**
   - Descargar de: https://www.python.org/downloads/
   - ✅ Durante la instalación, marcar "Add Python to PATH"

2. **Node.js 18 o superior**
   - Descargar de: https://nodejs.org/
   - Recomendado: Versión LTS (Long Term Support)

3. **Git** (opcional, pero recomendado)
   - Descargar de: https://git-scm.com/download/win

---

## Paso 1: Verificar Instalaciones

Abrir **PowerShell** o **CMD** y ejecutar:

```powershell
python --version
# Debe mostrar: Python 3.11.x o superior

node --version
# Debe mostrar: v18.x.x o superior

npm --version
# Debe mostrar: 9.x.x o superior
```

Si algún comando no funciona, reiniciar la computadora después de instalar.

---

## Paso 2: Extraer el Proyecto

1. Descomprimir el archivo `tec-azuay-windows.zip`
2. Colocar la carpeta en una ubicación fácil de acceder, por ejemplo:
   ```
   C:\Proyectos\tec-azuay-windows\
   ```

---

## Paso 3: Instalar Backend Django

### 3.1. Abrir PowerShell en la carpeta del proyecto

1. Navegar a la carpeta `backend`:
   ```powershell
   cd C:\Proyectos\tec-azuay-windows\backend
   ```

### 3.2. Crear entorno virtual de Python

```powershell
python -m venv venv
```

### 3.3. Activar el entorno virtual

```powershell
.\venv\Scripts\Activate.ps1
```

**Si aparece un error de permisos**, ejecutar esto primero:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Luego volver a intentar activar el entorno virtual.

### 3.4. Instalar dependencias de Python

```powershell
pip install django djangorestframework django-cors-headers django-filter pandas openpyxl
```

### 3.5. Aplicar migraciones de base de datos

```powershell
python manage.py migrate
```

### 3.6. Crear usuario administrador

```powershell
python manage.py createsuperuser
```

Te pedirá:
- **Username**: `admin` (o el que prefieras)
- **Email**: Tu correo (opcional, puedes dejarlo en blanco)
- **Password**: Crear una contraseña segura
- **Password (again)**: Repetir la contraseña

**¡IMPORTANTE!** Guardar estas credenciales, las necesitarás para acceder al panel de administración.

### 3.7. Iniciar el servidor Django

```powershell
python manage.py runserver
```

Deberías ver:
```
Starting development server at http://127.0.0.1:8000/
```

**¡No cerrar esta ventana!** El servidor debe estar corriendo.

### 3.8. Verificar que funciona

Abrir el navegador y ir a:
```
http://localhost:8000/admin
```

Deberías ver el panel de administración de Django. Iniciar sesión con las credenciales que creaste.

---

## Paso 4: Instalar Frontend Angular

### 4.1. Abrir una NUEVA ventana de PowerShell

No cerrar la ventana anterior donde está corriendo Django.

### 4.2. Navegar a la carpeta frontend

```powershell
cd C:\Proyectos\tec-azuay-windows\frontend
```

### 4.3. Instalar dependencias de Node.js

```powershell
npm install
```

Esto puede tomar 5-10 minutos.

### 4.4. Iniciar el servidor de desarrollo de Angular

```powershell
npm start
```

O también puedes usar:
```powershell
ng serve
```

Deberías ver:
```
** Angular Live Development Server is listening on localhost:4200 **
```

### 4.5. Verificar que funciona

Abrir el navegador y ir a:
```
http://localhost:4200
```

Deberías ver la página principal del sistema TEC AZUAY.

---

## Paso 5: Importar Datos

Tienes dos opciones para importar los datos del Power BI:

### Opción A: Importación Manual (Panel de Administración)

1. Ir a `http://localhost:8000/admin`
2. Iniciar sesión
3. Hacer clic en **"POAs Institucionales"** → **"Agregar POA Institucional"**
4. Llenar el formulario con los datos de tu Excel
5. Guardar
6. Repetir para cada registro

**Ventaja**: Control total sobre cada registro
**Desventaja**: Lento si tienes muchos registros

### Opción B: Importación Masiva (Script Python)

1. Colocar tus archivos CSV en la carpeta `backend/data/`
2. Abrir PowerShell en `backend` (con el entorno virtual activado)
3. Ejecutar:
   ```powershell
   python importar_datos.py
   ```

**Ventaja**: Rápido para muchos registros
**Desventaja**: Requiere que los CSVs estén en el formato correcto

---

## Paso 6: Uso Diario

### Iniciar el Sistema

Cada vez que quieras usar el sistema:

1. **Iniciar Backend Django**:
   ```powershell
   cd C:\Proyectos\tec-azuay-windows\backend
   .\venv\Scripts\Activate.ps1
   python manage.py runserver
   ```

2. **Iniciar Frontend Angular** (en otra ventana):
   ```powershell
   cd C:\Proyectos\tec-azuay-windows\frontend
   npm start
   ```

3. Abrir el navegador en `http://localhost:4200`

### Detener el Sistema

- Presionar `Ctrl + C` en ambas ventanas de PowerShell

---

## Solución de Problemas

### Error: "python no se reconoce como comando"

**Solución**: Python no está en el PATH. Reinstalar Python marcando "Add Python to PATH".

### Error: "ng no se reconoce como comando"

**Solución**: Instalar Angular CLI globalmente:
```powershell
npm install -g @angular/cli
```

### Error: "No se puede ejecutar scripts en este sistema"

**Solución**: Cambiar la política de ejecución:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Error: "Port 8000 already in use"

**Solución**: Hay otro proceso usando el puerto. Cerrar todas las ventanas de PowerShell y volver a intentar.

### Error: "Port 4200 already in use"

**Solución**: Usar otro puerto:
```powershell
ng serve --port 4300
```

### La página no carga / Error de conexión

**Solución**: 
1. Verificar que el backend Django esté corriendo (`http://localhost:8000/admin` debe funcionar)
2. Verificar que el frontend Angular esté corriendo
3. Revisar la consola del navegador (F12) para ver errores

---

## Ubicación de la Base de Datos

La base de datos SQLite está en:
```
C:\Proyectos\tec-azuay-windows\backend\db.sqlite3
```

**Para hacer respaldo**:
1. Copiar el archivo `db.sqlite3`
2. Pegarlo en otra ubicación con un nombre como `db_respaldo_2024_12_12.sqlite3`

**Para restaurar un respaldo**:
1. Detener el servidor Django
2. Eliminar el archivo `db.sqlite3` actual
3. Renombrar tu respaldo a `db.sqlite3`
4. Reiniciar el servidor Django

---

## Próximos Pasos

1. Lee `docs/DONDE_ESTA_LA_BASE_DE_DATOS.md` para entender cómo funciona la base de datos
2. Lee `docs/QUE_HACER_CUANDO_LLEGA_UN_POA.md` para aprender el flujo de trabajo
3. Lee `docs/ESTRUCTURA_DATOS_REALES.md` para ver la estructura completa de datos
4. Explora el panel de administración en `http://localhost:8000/admin`
5. Comienza a agregar tus POAs, Proyectos y datos del PEDI

---

## Contacto y Soporte

Si tienes problemas con la instalación:

1. Revisar esta guía nuevamente
2. Revisar la sección de "Solución de Problemas"
3. Buscar el error en Google (la mayoría de errores de Django/Angular tienen soluciones en Stack Overflow)

---

**¡Listo!** Tu sistema de seguimiento institucional está instalado y funcionando. 🎉
