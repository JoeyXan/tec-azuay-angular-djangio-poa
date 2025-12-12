# ¿Dónde Está la Base de Datos?

## Respuesta Simple

La base de datos está en un archivo llamado **`db.sqlite3`** dentro de la carpeta `backend`.

**Ubicación exacta**:
```
tec-azuay-windows/
└── backend/
    └── db.sqlite3  ← AQUÍ ESTÁ LA BASE DE DATOS
```

## ¿Qué es SQLite?

SQLite es una base de datos que se guarda en un solo archivo. No necesitas instalar PostgreSQL ni MySQL. Todo está en ese archivo `db.sqlite3`.

**Ventajas**:
- ✅ No necesitas instalar nada extra
- ✅ Funciona en Windows sin configuración
- ✅ Puedes copiar el archivo para hacer respaldos
- ✅ Fácil de usar

## ¿Cómo Ver los Datos?

Tienes 3 opciones para ver y editar los datos:

### Opción 1: Panel de Administración Django (MÁS FÁCIL)

1. Abrir el navegador
2. Ir a: `http://localhost:8000/admin`
3. Iniciar sesión con tu usuario
4. Ver y editar POAs, Proyectos, Carreras, etc.

**Esta es la forma más fácil y recomendada.**

### Opción 2: DB Browser for SQLite (VISUAL)

1. Descargar DB Browser: https://sqlitebrowser.org/dl/
2. Instalar el programa
3. Abrir el archivo `backend/db.sqlite3`
4. Ver las tablas y datos visualmente

### Opción 3: Desde Python (PROGRAMÁTICO)

```python
import sqlite3

# Conectar a la base de datos
conn = sqlite3.connect('backend/db.sqlite3')
cursor = conn.cursor()

# Ver todos los POAs
cursor.execute('SELECT * FROM api_poa')
poas = cursor.fetchall()

for poa in poas:
    print(poa)

conn.close()
```

## Tablas de la Base de Datos

Dentro del archivo `db.sqlite3` hay varias tablas:

| Tabla | Descripción |
|-------|-------------|
| `api_poa` | Planificación Operativa Anual |
| `api_project` | Proyectos Institucionales |
| `api_career` | Carreras Académicas |
| `api_activity` | Actividades |
| `api_administrativeunit` | Unidades Administrativas |
| `api_academicunit` | Unidades Académicas |
| `api_pedi` | Plan Estratégico (PEDI) |
| `auth_user` | Usuarios del sistema |

## ¿La Base de Datos se Actualiza Automáticamente?

**NO**, la base de datos NO se actualiza automáticamente.

Tú debes actualizar los datos manualmente cuando:
- Te entregan un nuevo POA
- Los responsables reportan avances
- Se crea un nuevo proyecto
- Cambia el estado de una actividad

## Hacer Respaldo de la Base de Datos

Es muy fácil hacer un respaldo:

1. Ir a la carpeta `backend`
2. Copiar el archivo `db.sqlite3`
3. Pegarlo en otra carpeta con un nombre como `db_respaldo_2024_12_08.sqlite3`

**¡Listo!** Tienes un respaldo completo.

Para restaurar un respaldo:
1. Eliminar el archivo `db.sqlite3` actual
2. Renombrar tu respaldo a `db.sqlite3`
3. Reiniciar el servidor Django

---

**Siguiente**: Lee `QUE_HACER_CUANDO_LLEGA_UN_POA.md` para saber cómo ingresar datos.
