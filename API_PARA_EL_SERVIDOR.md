# Lo que necesita el cliente del servidor

Revisión del repositorio `Isaac2225/Servidor_Proyecto_2` (rama `main`) y lista de los JSON
que necesita la web. URL base: `http://localhost:8080/api`.

> No he podido arrancar el servidor todavía porque en el repositorio no está el script de la
> base de datos `proyecto_2` (con `ddl-auto=none` las tablas tienen que existir antes).
> **Por favor, sube el `.sql` con las tablas (y algunos datos de prueba) al repositorio.**

---

## 1. Errores encontrados en el código

| # | Dónde | Problema | Propuesta |
|---|---|---|---|
| 1 | `Producto.precioUnidad`, `Pedidos.precioTotal`, `Material.precioMaterial` | Son `Long`: no admiten decimales, así que un precio como 29,50 € no se puede guardar | `BigDecimal` en Java y `DECIMAL(10,2)` en MySQL |
| 2 | `Producto` | Falta `idCalidad`. La web muestra y filtra por calidad (Primera, Segunda, Tercera) | Añadir `id_calidad` (relación con `Calidad`) |
| 3 | `Categoria`, `Color`, `Calidad`, `Material` | No tienen `@Entity`, ni repositorio, ni controlador, así que no se pueden pedir | Convertirlas en entidades y crear los `GET` de la sección 2 |
| 4 | `Usuario` | No existe | Crear la entidad con los atributos del diagrama, más la contraseña (cifrada) |
| 5 | `Calidad.tipo` | Es `char` y no cabe "Primera" | `String` |
| 6 | `Categoria.desc` | `DESC` es palabra reservada en SQL: al convertirla en entidad, las consultas fallarán | Llamar a la columna `descr`, como en `Producto` |
| 7 | `Pedidos` | Columnas con tildes (`descripción`, `número_artículo`, `devolución`), mientras que `Producto` no las usa | Mejor sin tildes (`descr`, `n_articulo`, `devolucion`), para evitar problemas de codificación |
| 8 | `Pedidos.devolucion` | Es `Long` | `String` ("No", "Solicitada"…) o `Boolean` |
| 9 | `PUT /productos/{id}` y `PUT /pedidos/{id}` | Si el JSON no trae un campo, se guarda `null` | El cliente siempre enviará el objeto completo (tenlo en cuenta) |
| 10 | `DemoApplicationTests` | `mvn package` falla si no hay MySQL arrancado | Ejecutar con `-DskipTests` o usar H2 en los tests |

Nota: el proyecto usa Spring Boot 4.2.0 y Java 25, así que hace falta tener el JDK 25 instalado.

---

## 2. Endpoints y JSON que necesita la web

Las fechas van como `"AAAA-MM-DD"` y los precios como número con decimales.

### Catálogo, inicio y ficha de producto

`GET /productos` (y `GET /productos/{id}`)
```json
[
  {
    "id": 2,
    "nombre": "Bolso bandolera burdeos",
    "descr": "Bolso bandolera de piel de vacuno con solapa…",
    "img": "img/bolso-burdeos.png",
    "precioUnidad": 195.00,
    "fechaCreacion": "2026-09-10",
    "paisOrigen": "Italia",
    "idCat": 2,
    "idColor": 4,
    "idCalidad": 1
  }
]
```
Ya existe: solo faltan `idCalidad` y los decimales en `precioUnidad`.

`GET /categorias`
```json
[ { "id": 2, "nombre": "Bolsos", "descr": "Bolsos de mano y bandoleras" } ]
```

`GET /colores`
```json
[ { "id": 4, "nombre": "Burdeos", "hex": "#6E1F2A" } ]
```

`GET /calidades`
```json
[ { "id": 1, "tipo": "Primera" } ]
```

### Mi cuenta

`GET /pedidos?idCliente=7`: los pedidos de un cliente. Hoy solo se puede filtrar por `nombre`.
```json
[
  {
    "id": 1057,
    "nombre": "Bolso",
    "descr": "Bolso de mano negro",
    "fechaCompra": "2026-11-25",
    "fechaEntrega": "2026-12-02",
    "nArticulo": 1,
    "precioTotal": 240.00,
    "devolucion": "No",
    "idCliente": 7
  }
]
```

`PUT /pedidos/{id}`: para pedir una devolución el cliente envía el pedido completo con `"devolucion": "Solicitada"`.

### Carrito (confirmar compra)

`POST /pedidos`: el cliente envía esto y espera el pedido creado, con su `id`:
```json
{
  "nombre": "Pedido web",
  "descr": "Bolso bandolera burdeos x1, Cartera de piel x1",
  "nArticulo": 2,
  "precioTotal": 246.90,
  "idCliente": 7,
  "fechaEntrega": null,
  "devolucion": "No"
}
```
Para más adelante: guardar qué productos lleva cada pedido (tabla `pedido_producto` con `id_pedido`, `id_producto` y `cantidad`). Así el `POST` podría recibir `"lineas": [{ "idProducto": 2, "cantidad": 1 }]`.

### Login y registro

`POST /usuarios/login`
```json
{ "correo": "laura@ejemplo.com", "password": "1234" }
```
Respuesta `200` con el usuario, **sin la contraseña**, o `401` si los datos no son correctos:
```json
{
  "id": 7, "nombre": "Laura Martín", "tel": "600000000", "fechaNacimiento": "2000-01-31",
  "direccion": "Calle …", "descr": "Taller de marroquinería", "correo": "laura@ejemplo.com",
  "pais": "España", "tipo": "Cliente"
}
```

`POST /usuarios`: registro. Recibe los mismos campos más `"password"`, y `tipo` siempre es `"Cliente"`. Devuelve `409` si el correo ya existe.

### Panel de administración

- `GET /usuarios`: lista de usuarios, sin contraseñas.
- `GET /materiales` → `[ { "id": 1, "proveedor": "…", "cat": "Piel en bruto vacuno", "idCalidad": 1, "precioMaterial": 12.40 } ]`
- `POST /productos`, `PUT /productos/{id}` y `DELETE /productos/{id}`: ya existen.

---

## 3. Orden recomendado

1. Subir el script `.sql` de la base de datos.
2. Arreglar los precios (decimales) y añadir `idCalidad` a `Producto`.
3. Añadir `GET /categorias`, `/colores` y `/calidades`, con los que ya funcionan catálogo, inicio y ficha.
4. Añadir `GET /pedidos?idCliente=` y el login.
