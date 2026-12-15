/* Página de inicio: categorías, destacados y fotos de la portada */

document.addEventListener("DOMContentLoaded", () => {
  // Iconos de lupa del buscador
  document.getElementById("icono-lupa").innerHTML = ICONO_LUPA;
  document.getElementById("boton-buscar").insertAdjacentHTML("afterbegin", ICONO_LUPA);

  // Accesos rápidos a cada categoría
  document.getElementById("accesos-categorias").innerHTML = CATEGORIAS
    .map((c) => `<a href="catalogo.html?cat=${c.id}">${c.nombre}</a>`)
    .join("");

  // Collage de fotos: un producto grande y dos pequeños
  const grande = buscarPorId(PRODUCTOS, 2);
  const pequenos = [buscarPorId(PRODUCTOS, 8), buscarPorId(PRODUCTOS, 4)];
  document.getElementById("collage").innerHTML = `
    <a href="producto.html?id=${grande.id}" class="grande">
      <img src="${grande.img}" alt="${grande.nombre}">
      <span class="etiqueta-precio"><span>${grande.nombre}</span><strong>${euros(grande.precio_unidad)}</strong></span>
    </a>
    ${pequenos.map((p) => `<a href="producto.html?id=${p.id}"><img src="${p.img}" alt="${p.nombre}"></a>`).join("")}`;

  // Tarjetas de categoría
  document.getElementById("lista-categorias").innerHTML = CATEGORIAS.map((c) => `
    <a class="tarjeta-categoria" href="catalogo.html?cat=${c.id}">
      <img src="${c.img}" alt="${c.nombre}">
      <div><strong>${c.nombre}</strong><span class="texto-suave">${c.desc}</span></div>
    </a>`).join("");

  // Destacados: los 4 productos de calidad Primera más recientes
  const destacados = PRODUCTOS
    .filter((p) => p.id_calidad === 1)
    .sort((a, b) => b.fecha_creacion.localeCompare(a.fecha_creacion))
    .slice(0, 4);
  document.getElementById("lista-destacados").innerHTML = destacados.map(tarjetaProducto).join("");
});
