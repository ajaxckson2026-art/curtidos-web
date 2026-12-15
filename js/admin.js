/* Panel de administración: una pestaña por cada tabla del diagrama */

const nombreCategoria = (id) => buscarPorId(CATEGORIAS, id).nombre;
const nombreCalidad = (id) => buscarPorId(CALIDADES, id).tipo;
const celdaColor = (id) => {
  const c = buscarPorId(COLORES, id);
  return `<span class="muestra-color" style="background:${c.hex}"></span>${c.nombre}`;
};

// Cada tabla: título, columnas y cómo se pinta cada fila
const TABLAS = {
  productos: {
    titulo: "Productos", tabla: "Producto", datos: PRODUCTOS,
    columnas: ["ID", "Imagen", "Nombre", "Categoría", "Color", "Calidad", "País origen", "Precio/ud.", "Fecha creación"],
    fila: (p) => [p.id, `<img class="miniatura" src="${p.img}" alt="">`, p.nombre, nombreCategoria(p.id_cat), celdaColor(p.id_color), nombreCalidad(p.id_calidad), p.pais_origen, euros(p.precio_unidad), fecha(p.fecha_creacion)]
  },
  materiales: {
    titulo: "Materiales", tabla: "Material", datos: MATERIALES,
    columnas: ["ID", "Proveedor", "CAT", "Calidad", "Precio material"],
    fila: (m) => [m.id, m.proveedor, m.cat, m.calidad, euros(m.precio_material)]
  },
  categorias: {
    titulo: "Categorías", tabla: "Categoria", datos: CATEGORIAS,
    columnas: ["ID", "Nombre", "Descripción"],
    fila: (c) => [c.id, c.nombre, c.desc]
  },
  colores: {
    titulo: "Colores", tabla: "Color", datos: COLORES,
    columnas: ["ID", "Nombre", "Hex"],
    fila: (c) => [c.id, celdaColor(c.id), c.hex]
  },
  calidades: {
    titulo: "Calidades", tabla: "Calidad", datos: CALIDADES,
    columnas: ["ID", "Tipo"],
    fila: (c) => [c.id, c.tipo]
  },
  pedidos: {
    titulo: "Pedidos", tabla: "Pedidos", datos: PEDIDOS.concat(leerGuardado("curtidos_pedidos", [])),
    columnas: ["ID", "Nombre", "Desc", "id_cliente", "Fecha compra", "Fecha entrega", "Nº artículos", "Precio total", "Devolución"],
    fila: (p) => [p.id, p.nombre, p.desc, p.id_cliente, fecha(p.fecha_compra), fecha(p.fecha_entrega), p.n_articulo, euros(p.precio_total), p.devolucion]
  },
  usuarios: {
    titulo: "Usuarios", tabla: "Usuario", datos: USUARIOS.concat(leerGuardado("curtidos_usuarios_registrados", [])),
    columnas: ["ID", "Nombre", "Correo", "Teléfono", "País", "Fecha nacimiento", "Dirección", "Tipo"],
    fila: (u) => [u.id, u.nombre, u.correo, u.tel, u.pais, fecha(u.fecha_nacimiento), u.direccion, u.tipo]
  }
};

let tablaActual = "productos";

function pintarMenu() {
  document.getElementById("admin-menu").innerHTML = Object.entries(TABLAS).map(([clave, t]) => `
    <button type="button" data-tabla="${clave}" class="${clave === tablaActual ? "activo" : ""}">
      <span>${t.titulo}</span><span style="opacity: 0.7; font-size: 13px">${t.datos.length}</span>
    </button>`).join("");
}

function pintarTabla() {
  const t = TABLAS[tablaActual];
  const texto = document.getElementById("filtro-admin").value.trim().toLowerCase();

  document.getElementById("titulo-tabla").textContent = t.titulo;
  document.getElementById("nombre-tabla").textContent = "Tabla: " + t.tabla;
  document.getElementById("nuevo").hidden = tablaActual !== "productos";
  if (tablaActual !== "productos") document.getElementById("form-producto").hidden = true;

  document.getElementById("cabecera-tabla").innerHTML =
    t.columnas.map((c) => `<th>${c}</th>`).join("") + '<th style="text-align: right">Acciones</th>';

  const filas = t.datos
    .map(t.fila)
    .filter((celdas) => texto === "" || celdas.join(" ").toLowerCase().includes(texto));

  document.getElementById("cuerpo-tabla").innerHTML = filas.map((celdas) => `
    <tr>
      ${celdas.map((c) => `<td>${c === "" || c === undefined ? "—" : c}</td>`).join("")}
      <td style="text-align: right; white-space: nowrap">
        <button type="button" class="btn btn-secundario" style="min-height: 36px; font-size: 13px; padding: 0 12px">Editar</button>
        <button type="button" class="btn-peligro">Borrar</button>
      </td>
    </tr>`).join("");
}

function rellenarSelects() {
  document.getElementById("p-cat").innerHTML = CATEGORIAS.map((c) => `<option value="${c.id}">${c.nombre}</option>`).join("");
  document.getElementById("p-color").innerHTML = COLORES.map((c) => `<option value="${c.id}">${c.nombre}</option>`).join("");
  document.getElementById("p-calidad").innerHTML = CALIDADES.map((c) => `<option value="${c.id}">${c.tipo}</option>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  rellenarSelects();
  pintarMenu();
  pintarTabla();

  document.getElementById("admin-menu").addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-tabla]");
    if (!boton) return;
    tablaActual = boton.dataset.tabla;
    document.getElementById("filtro-admin").value = "";
    pintarMenu();
    pintarTabla();
  });

  document.getElementById("filtro-admin").addEventListener("input", pintarTabla);

  const formulario = document.getElementById("form-producto");
  document.getElementById("nuevo").addEventListener("click", () => { formulario.hidden = false; });
  document.getElementById("cancelar").addEventListener("click", () => { formulario.reset(); formulario.hidden = true; });

  // Guardar un producto nuevo (solo en memoria: al recargar desaparece)
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let valido = true;
    formulario.querySelectorAll("input[required]").forEach((input) => {
      const campo = input.closest(".campo");
      const mensaje = input.value.trim() === "" ? "Este campo es obligatorio" : "";
      campo.querySelector(".error").textContent = mensaje;
      campo.classList.toggle("con-error", mensaje !== "");
      if (mensaje) valido = false;
    });
    if (!valido) return;

    const archivo = document.getElementById("p-img").files[0];
    PRODUCTOS.push({
      id: Math.max(...PRODUCTOS.map((p) => p.id)) + 1,
      nombre: document.getElementById("p-nombre").value.trim(),
      id_color: Number(document.getElementById("p-color").value),
      precio_unidad: Number(document.getElementById("p-precio").value),
      desc: document.getElementById("p-desc").value.trim(),
      img: archivo ? URL.createObjectURL(archivo) : "img/cartera.png",
      pais_origen: document.getElementById("p-pais").value.trim(),
      id_cat: Number(document.getElementById("p-cat").value),
      id_calidad: Number(document.getElementById("p-calidad").value),
      fecha_creacion: hoy()
    });

    formulario.reset();
    formulario.hidden = true;
    pintarMenu();
    pintarTabla();
  });
});
