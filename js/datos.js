/* =========================================================
   DATOS DE EJEMPLO
   Cada array es una tabla de la base de datos, con los
   atributos del diagrama entidad-relación (Chen).
   Cuando haya base de datos real, estos datos llegarán
   del servidor (PHP, Node…) en lugar de estar aquí.
   ========================================================= */

// Categoria (ID, Nombre, Desc)
const CATEGORIAS = [
  { id: 1, nombre: "Confección", desc: "Cazadoras y prendas de piel", img: "img/cazadora-marron.png" },
  { id: 2, nombre: "Bolsos", desc: "Bolsos de mano y bandoleras", img: "img/bolso-burdeos.png" },
  { id: 3, nombre: "Pequeña marroquinería", desc: "Carteras y monederos", img: "img/cartera.png" },
  { id: 4, nombre: "Accesorios", desc: "Cinturones de piel", img: "img/cinturon-burdeos.png" }
];

// Calidad (ID, Tipo)
const CALIDADES = [
  { id: 1, tipo: "Primera" },
  { id: 2, tipo: "Segunda" },
  { id: 3, tipo: "Tercera" }
];

// Color (ID, Nombre, Hex)
const COLORES = [
  { id: 1, nombre: "Marrón", hex: "#6B3E2E" },
  { id: 2, nombre: "Coñac", hex: "#8B4A2B" },
  { id: 3, nombre: "Chocolate", hex: "#3E2723" },
  { id: 4, nombre: "Burdeos", hex: "#6E1F2A" },
  { id: 5, nombre: "Negro", hex: "#1F1B18" }
];

// Producto (ID, Nombre, Color, Precio_unidad, Desc, img, País origen, id_cat, Fecha creación)
// id_calidad: une el producto con la tabla Calidad
const PRODUCTOS = [
  { id: 1, nombre: "Cazadora de piel marrón", id_color: 1, precio_unidad: 289.00, desc: "Cazadora de piel de cordero con cremallera central, cuello camisero y puños elásticos.", img: "img/cazadora-marron.png", pais_origen: "España", id_cat: 1, id_calidad: 1, fecha_creacion: "2026-09-02" },
  { id: 2, nombre: "Bolso bandolera burdeos", id_color: 4, precio_unidad: 195.00, desc: "Bolso bandolera de piel de vacuno con solapa y correa ajustable. Piel lisa de flor entera, interior forrado y cierre metálico dorado.", img: "img/bolso-burdeos.png", pais_origen: "Italia", id_cat: 2, id_calidad: 1, fecha_creacion: "2026-09-10" },
  { id: 3, nombre: "Cartera de piel", id_color: 3, precio_unidad: 45.00, desc: "Cartera de piel curtida al vegetal, cosida a mano, con compartimentos para tarjetas y billetes.", img: "img/cartera.png", pais_origen: "España", id_cat: 3, id_calidad: 1, fecha_creacion: "2026-09-15" },
  { id: 4, nombre: "Cinturón de piel burdeos", id_color: 4, precio_unidad: 69.00, desc: "Cinturón de piel lisa con hebilla metálica dorada. Ancho de 3 cm.", img: "img/cinturon-burdeos.png", pais_origen: "Italia", id_cat: 4, id_calidad: 1, fecha_creacion: "2026-10-01" },
  { id: 5, nombre: "Bandolera de piel grabada", id_color: 3, precio_unidad: 159.00, desc: "Bandolera de piel con grabado, correa ancha ajustable y cierre de cremallera.", img: "img/bandolera-grabada.png", pais_origen: "Portugal", id_cat: 2, id_calidad: 2, fecha_creacion: "2026-10-20" },
  { id: 6, nombre: "Bolso de mano negro", id_color: 5, precio_unidad: 240.00, desc: "Bolso de mano de piel negra con asa superior, correa desmontable y cierre metálico.", img: "img/bolso-negro.png", pais_origen: "Francia", id_cat: 2, id_calidad: 1, fecha_creacion: "2026-11-05" },
  { id: 7, nombre: "Cazadora estampada", id_color: 1, precio_unidad: 320.00, desc: "Cazadora de piel estampada con cuello y vivos en contraste y puños de punto.", img: "img/cazadora-estampada.png", pais_origen: "Italia", id_cat: 1, id_calidad: 2, fecha_creacion: "2026-11-18" },
  { id: 8, nombre: "Cazadora con cuello de pelo", id_color: 2, precio_unidad: 349.00, desc: "Cazadora corta de piel con cuello de pelo, bolsillos de solapa y bajo de punto.", img: "img/cazadora-pelo.png", pais_origen: "España", id_cat: 1, id_calidad: 1, fecha_creacion: "2026-12-03" }
];

// Usuario (ID, Nombre, tel, Fecha_nacimiento, Dirección, Desc, Correo, País, Tipo)
const USUARIOS = [
  { id: 1, nombre: "Administrador", tel: "[Teléfono]", fecha_nacimiento: "", direccion: "[Dirección de la curtiduría]", desc: "Cuenta de administración", correo: "admin@ejemplo.com", pais: "España", tipo: "Admin" },
  { id: 7, nombre: "Laura Martín", tel: "[Teléfono]", fecha_nacimiento: "[dd/mm/aaaa]", direccion: "[Calle, número, ciudad]", desc: "Taller de marroquinería artesanal.", correo: "laura@ejemplo.com", pais: "España", tipo: "Cliente" }
];

// Pedidos (ID, Nombre, Fecha_compra, Precio total, n_articulo, Desc, id_cliente, Fecha_entrega, Devolucion)
const PEDIDOS = [
  { id: 1042, nombre: "Cazadoras", fecha_compra: "2026-11-12", precio_total: 638.00, n_articulo: 2, desc: "Cazadora de piel marrón y cazadora con cuello de pelo", id_cliente: 7, fecha_entrega: "2026-11-19", devolucion: "No" },
  { id: 1057, nombre: "Bolso", fecha_compra: "2026-11-25", precio_total: 240.00, n_articulo: 1, desc: "Bolso de mano negro", id_cliente: 7, fecha_entrega: "2026-12-02", devolucion: "Solicitada" },
  { id: 1063, nombre: "Accesorios", fecha_compra: "2026-12-01", precio_total: 114.00, n_articulo: 2, desc: "Cinturón de piel burdeos y cartera de piel", id_cliente: 7, fecha_entrega: "", devolucion: "No" }
];

// Material (ID, Proveedor, CAT, Calidad, Precio_material)
const MATERIALES = [
  { id: 1, proveedor: "[Proveedor A]", cat: "Piel en bruto vacuno", calidad: "Primera", precio_material: 12.40 },
  { id: 2, proveedor: "[Proveedor B]", cat: "Tanino vegetal", calidad: "Primera", precio_material: 3.10 },
  { id: 3, proveedor: "[Proveedor C]", cat: "Sales de cromo", calidad: "Segunda", precio_material: 2.75 },
  { id: 4, proveedor: "[Proveedor A]", cat: "Piel en bruto ovino", calidad: "Segunda", precio_material: 7.80 }
];
