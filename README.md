# CURTIDOS · Cliente web (Proyecto 2)

Parte **cliente** de la tienda de artículos de piel: HTML, CSS y JavaScript sin frameworks.
El servidor (Spring Boot + MySQL) está en otro repositorio:
https://github.com/Isaac2225/Servidor_Proyecto_2

## Cómo abrirla

1. Abre la carpeta en Visual Studio Code.
2. Pulsa **Go Live** (extensión Live Server) o abre `index.html` en el navegador.

Usuarios de prueba (cualquier contraseña):
- `laura@ejemplo.com` → cliente
- `admin@ejemplo.com` → administrador

## Páginas

| Archivo | Pantalla |
|---|---|
| `index.html` | Inicio |
| `catalogo.html` | Catálogo con filtros (categoría, color, calidad) |
| `producto.html?id=N` | Ficha de producto |
| `carrito.html` | Carrito y compra en 4 pasos |
| `cuenta.html` | Mis datos y mis pedidos (devoluciones) |
| `login.html` | Entrar / crear cuenta |
| `contacto.html` | Formulario de contacto |
| `admin.html` | Panel de administración (una pestaña por tabla) |

## Estructura

```
css/styles.css     estilos comunes
js/datos.js        datos de ejemplo (una lista por tabla del diagrama E-R)
js/app.js          cabecera, pie, carrito (localStorage) y funciones comunes
js/<página>.js     lógica de cada página
img/               fotos de los productos
```

## Conexión con el servidor

De momento los datos salen de `js/datos.js`. El siguiente paso es pedirlos al servidor con `fetch`
(`http://localhost:8080/api/...`). Lo que necesita la web está en
[API_PARA_EL_SERVIDOR.md](API_PARA_EL_SERVIDOR.md).
