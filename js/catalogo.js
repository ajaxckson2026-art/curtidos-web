/* Catálogo: filtros por categoría, color y calidad, búsqueda y orden */

// Estado de los filtros (null = sin filtro)
const filtros = {
  categoria: null,
  color: null,
  calidad: null,
  texto: "",
  orden: "recientes"
};

function productosFiltrados() {
  const texto = filtros.texto.trim().toLowerCase();
  let lista = PRODUCTOS.filter((p) =>
    (filtros.categoria === null || p.id_cat === filtros.categoria) &&
    (filtros.color === null || p.id_color === filtros.color) &&
    (filtros.calidad === null || p.id_calidad === filtros.calidad) &&
    (texto === "" || p.nombre.toLowerCase().includes(texto) || p.desc.toLowerCase().includes(texto))
  );

  if (filtros.orden === "precio-asc") lista.sort((a, b) => a.precio_unidad - b.precio_unidad);
  else if (filtros.orden === "precio-desc") lista.sort((a, b) => b.precio_unidad - a.precio_unidad);
  else lista.sort((a, b) => b.fecha_creacion.localeCompare(a.fecha_creacion));

  return lista;
}

function pintarFiltros() {
  // Categorías (con número de productos)
  const todas = `<button type="button" class="boton-filtro ${filtros.categoria === null ? "activo" : ""}" data-cat="">
      <span>Todas</span><span>${PRODUCTOS.length}</span></button>`;
  document.getElementById("filtro-categorias").innerHTML = todas + CATEGORIAS.map((c) => {
    const n = PRODUCTOS.filter((p) => p.id_cat === c.id).length;
    return `<button type="button" class="boton-filtro ${filtros.categoria === c.id ? "activo" : ""}" data-cat="${c.id}">
      <span>${c.nombre}</span><span>${n}</span></button>`;
  }).join("");

  // Colores (círculos con el Hex de la tabla Color)
  document.getElementById("filtro-colores").innerHTML = COLORES.map((c) =>
    `<button type="button" class="muestra ${filtros.color === c.id ? "activo" : ""}" data-color="${c.id}"
       style="background:${c.hex}" aria-label="${c.nombre}" title="${c.nombre}"></button>`
  ).join("");
  const color = buscarPorId(COLORES, filtros.color);
  document.getElementById("texto-color").textContent = color ? "Color: " + color.nombre : "Todos los colores";

  // Calidades
  document.getElementById("filtro-calidades").innerHTML = CALIDADES.map((c) =>
    `<button type="button" class="pastilla ${filtros.calidad === c.id ? "activo" : ""}" data-calidad="${c.id}">${c.tipo}</button>`
  ).join("");
}

function pintarProductos() {
  const lista = productosFiltrados();
  document.getElementById("lista-productos").innerHTML = lista.map(tarjetaProducto).join("");
  document.getElementById("total-resultados").textContent = lista.length + (lista.length === 1 ? " producto" : " productos");
  document.getElementById("sin-resultados").hidden = lista.length > 0;
}

function actualizar() {
  pintarFiltros();
  pintarProductos();
}

document.addEventListener("DOMContentLoaded", () => {
  // Filtros que llegan por la URL: catalogo.html?cat=2 o ?q=bolso
  if (parametro("cat")) filtros.categoria = Number(parametro("cat"));
  if (parametro("q")) {
    filtros.texto = parametro("q");
    document.getElementById("buscar").value = filtros.texto;
  }

  // Clics en los filtros (un solo listener para todos los botones)
  document.querySelector(".filtros").addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");
    if (!boton) return;

    if (boton.dataset.cat !== undefined) {
      filtros.categoria = boton.dataset.cat === "" ? null : Number(boton.dataset.cat);
    } else if (boton.dataset.color) {
      const id = Number(boton.dataset.color);
      filtros.color = filtros.color === id ? null : id; // segundo clic lo quita
    } else if (boton.dataset.calidad) {
      const id = Number(boton.dataset.calidad);
      filtros.calidad = filtros.calidad === id ? null : id;
    } else if (boton.id === "quitar-filtros") {
      filtros.categoria = filtros.color = filtros.calidad = null;
      filtros.texto = "";
      document.getElementById("buscar").value = "";
    }
    actualizar();
  });

  document.getElementById("buscar").addEventListener("input", (evento) => {
    filtros.texto = evento.target.value;
    pintarProductos();
  });

  document.getElementById("orden").addEventListener("change", (evento) => {
    filtros.orden = evento.target.value;
    pintarProductos();
  });

  actualizar();
});
