/* Ficha de producto: lee ?id= de la URL y muestra el producto */

document.addEventListener("DOMContentLoaded", () => {
  // Si no hay id o no existe, se muestra el primero
  const producto = buscarPorId(PRODUCTOS, parametro("id")) || PRODUCTOS[0];
  const categoria = buscarPorId(CATEGORIAS, producto.id_cat);
  const calidad = buscarPorId(CALIDADES, producto.id_calidad);
  const color = buscarPorId(COLORES, producto.id_color);
  let cantidad = 1;

  document.title = "CURTIDOS · " + producto.nombre;

  document.getElementById("migas").innerHTML = `
    <a href="catalogo.html">Catálogo</a><span>/</span>
    <a href="catalogo.html?cat=${categoria.id}">${categoria.nombre}</a><span>/</span>
    <span style="color: var(--tinta)">${producto.nombre}</span>`;

  const foto = document.getElementById("foto");
  foto.src = producto.img;
  foto.alt = producto.nombre;

  document.getElementById("chip-categoria").textContent = categoria.nombre;
  document.getElementById("chip-calidad").textContent = "Calidad: " + calidad.tipo;
  document.getElementById("nombre").textContent = producto.nombre;
  document.getElementById("referencia").textContent =
    "Ref. #" + String(producto.id).padStart(4, "0") + " · País de origen: " + producto.pais_origen;
  document.getElementById("precio").textContent = euros(producto.precio_unidad);
  document.getElementById("descripcion").textContent = producto.desc;
  document.getElementById("color").innerHTML =
    `<span class="punto-color" style="background:${color.hex}"></span>${color.nombre}`;

  document.getElementById("dato-categoria").textContent = categoria.nombre;
  document.getElementById("dato-calidad").textContent = calidad.tipo;
  document.getElementById("dato-pais").textContent = producto.pais_origen;
  document.getElementById("dato-fecha").textContent = fecha(producto.fecha_creacion);

  // Cantidad y botón de añadir
  const botonAnadir = document.getElementById("anadir");
  const aviso = document.getElementById("aviso");

  function pintarCantidad() {
    document.getElementById("cantidad").textContent = cantidad;
    botonAnadir.textContent = "Añadir al carrito · " + euros(producto.precio_unidad * cantidad);
  }

  document.getElementById("menos").addEventListener("click", () => {
    cantidad = Math.max(1, cantidad - 1);
    aviso.hidden = true;
    pintarCantidad();
  });

  document.getElementById("mas").addEventListener("click", () => {
    cantidad++;
    aviso.hidden = true;
    pintarCantidad();
  });

  botonAnadir.addEventListener("click", () => {
    anadirAlCarrito(producto.id, producto.id_color, cantidad);
    aviso.hidden = false;
  });

  pintarCantidad();

  // Productos de la misma categoría
  const relacionados = PRODUCTOS.filter((p) => p.id_cat === producto.id_cat && p.id !== producto.id).slice(0, 4);
  document.getElementById("relacionados").innerHTML = relacionados.length
    ? relacionados.map(tarjetaProducto).join("")
    : '<p class="texto-suave">No hay más productos en esta categoría.</p>';
});
