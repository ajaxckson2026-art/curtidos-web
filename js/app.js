/* =========================================================
   CÓDIGO COMÚN A TODAS LAS PÁGINAS
   - Cabecera y pie de página
   - Carrito (guardado en localStorage)
   - Funciones de ayuda (precios, fechas, buscar por id…)
   ========================================================= */

/* ---------- Funciones de ayuda ---------- */

// 195 -> "195,00 €"
function euros(numero) {
  return numero.toFixed(2).replace(".", ",") + " €";
}

// "2026-11-12" -> "12/11/2026"
function fecha(texto) {
  if (!texto) return "—";
  const [a, m, d] = texto.split("-");
  return d && m && a ? `${d}/${m}/${a}` : texto;
}

function hoy() {
  return new Date().toISOString().slice(0, 10);
}

function buscarPorId(tabla, id) {
  return tabla.find((fila) => fila.id === Number(id));
}

// Lee un parámetro de la URL: producto.html?id=3 -> parametro("id") = "3"
function parametro(nombre) {
  return new URLSearchParams(window.location.search).get(nombre);
}

/* ---------- localStorage (con protección por si falla) ---------- */

function leerGuardado(clave, porDefecto) {
  try {
    const valor = localStorage.getItem(clave);
    return valor ? JSON.parse(valor) : porDefecto;
  } catch (e) {
    return porDefecto;
  }
}

function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (e) {
    console.warn("No se pudo guardar en localStorage", e);
  }
}

/* ---------- Carrito ---------- */
// Se guarda como lista de { id_producto, id_color, cantidad }

function leerCarrito() {
  return leerGuardado("curtidos_carrito", []);
}

function guardarCarrito(carrito) {
  guardar("curtidos_carrito", carrito);
  actualizarContadorCarrito();
}

function anadirAlCarrito(idProducto, idColor, cantidad) {
  const carrito = leerCarrito();
  const linea = carrito.find((l) => l.id_producto === idProducto && l.id_color === idColor);
  if (linea) {
    linea.cantidad += cantidad;
  } else {
    carrito.push({ id_producto: idProducto, id_color: idColor, cantidad: cantidad });
  }
  guardarCarrito(carrito);
}

function unidadesEnCarrito() {
  return leerCarrito().reduce((suma, l) => suma + l.cantidad, 0);
}

function actualizarContadorCarrito() {
  const contador = document.getElementById("contador-carrito");
  if (contador) contador.textContent = unidadesEnCarrito();
}

/* ---------- Usuario con sesión iniciada (simulado) ---------- */

function usuarioActual() {
  return leerGuardado("curtidos_usuario", null);
}

/* ---------- Plantillas HTML reutilizables ---------- */

const ICONO_CARRITO = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z"></path><path d="M6 6L5 3H2"></path><circle cx="9" cy="20" r="1.5"></circle><circle cx="18" cy="20" r="1.5"></circle></svg>`;

const ICONO_LUPA = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>`;

// Tarjeta de producto (catálogo, destacados, relacionados)
function tarjetaProducto(p) {
  const categoria = buscarPorId(CATEGORIAS, p.id_cat);
  const color = buscarPorId(COLORES, p.id_color);
  const calidad = buscarPorId(CALIDADES, p.id_calidad);
  return `
    <a class="tarjeta-producto" href="producto.html?id=${p.id}">
      <div class="foto">
        <img src="${p.img}" alt="${p.nombre}">
        <span class="chip">${calidad.tipo}</span>
      </div>
      <div class="info">
        <span class="meta">${categoria.nombre} · ${p.pais_origen}</span>
        <span class="nombre">${p.nombre}</span>
        <div class="pie">
          <span class="texto-suave"><span class="punto-color" style="background:${color.hex}"></span>${color.nombre}</span>
          <span class="precio">${euros(p.precio_unidad)}</span>
        </div>
      </div>
    </a>`;
}

/* ---------- Cabecera y pie ---------- */

function pintarCabecera() {
  const cabecera = document.getElementById("cabecera");
  if (!cabecera) return;
  const pagina = document.body.dataset.pagina;
  const activo = (nombre) => (pagina === nombre ? "activo" : "");
  const usuario = usuarioActual();
  const enlaceCuenta = usuario
    ? `<a href="cuenta.html" class="${activo("cuenta")}">Mi cuenta</a>`
    : `<a href="login.html" class="${activo("login")}">Entrar</a>`;

  cabecera.className = "cabecera";
  cabecera.innerHTML = `
    <div class="contenedor">
      <a href="index.html" class="logo">CURTIDOS</a>
      <nav class="menu" aria-label="Menú principal">
        <a href="index.html" class="${activo("inicio")}">Inicio</a>
        <a href="catalogo.html" class="${activo("catalogo")}">Catálogo</a>
        <a href="contacto.html" class="${activo("contacto")}">Contacto</a>
        ${enlaceCuenta}
        <a href="carrito.html" class="boton-carrito ${activo("carrito")}">
          ${ICONO_CARRITO}<span>Carrito (<span id="contador-carrito">0</span>)</span>
        </a>
      </nav>
    </div>`;
  actualizarContadorCarrito();
}

function pintarPie() {
  const pie = document.getElementById("pie");
  if (!pie) return;
  pie.className = "pie-pagina";
  pie.innerHTML = `
    <div class="contenedor columnas">
      <div>
        <strong style="font-family: var(--fuente-titulos); font-size: 20px; letter-spacing: 0.08em">CURTIDOS</strong>
        <span>[Dirección de la curtiduría]</span>
      </div>
      <div>
        <strong>Tienda</strong>
        <a href="catalogo.html">Catálogo</a>
        <a href="carrito.html">Carrito</a>
        <a href="cuenta.html">Mi cuenta</a>
      </div>
      <div>
        <strong>Empresa</strong>
        <a href="contacto.html">Contacto</a>
        <a href="admin.html">Acceso administración</a>
      </div>
      <div>
        <strong>Contacto</strong>
        <span>[Teléfono]</span>
        <span>[Correo de contacto]</span>
      </div>
    </div>
    <div class="contenedor legal">© ${new Date().getFullYear()} CURTIDOS · Aviso legal · Privacidad · Cookies</div>`;
}

// Se ejecuta en todas las páginas al cargar
document.addEventListener("DOMContentLoaded", () => {
  pintarCabecera();
  pintarPie();
});
