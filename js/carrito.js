/* Carrito y compra en 4 pasos. Al confirmar se crea un Pedido. */

const GASTOS_ENVIO = 6.90; // cámbialo por el precio real de envío
let paso = 1;

function calcularTotales() {
  const carrito = leerCarrito();
  let unidades = 0;
  let subtotal = 0;
  carrito.forEach((linea) => {
    const p = buscarPorId(PRODUCTOS, linea.id_producto);
    if (!p) return;
    unidades += linea.cantidad;
    subtotal += p.precio_unidad * linea.cantidad;
  });
  const envio = unidades > 0 ? GASTOS_ENVIO : 0;
  return { unidades, subtotal, envio, total: subtotal + envio };
}

function pintarLineas() {
  const carrito = leerCarrito();
  document.getElementById("carrito-vacio").hidden = carrito.length > 0;

  document.getElementById("lineas-carrito").innerHTML = carrito.map((linea, i) => {
    const p = buscarPorId(PRODUCTOS, linea.id_producto);
    if (!p) return "";
    const color = buscarPorId(COLORES, linea.id_color);
    const calidad = buscarPorId(CALIDADES, p.id_calidad);
    return `
      <div class="linea-carrito">
        <img src="${p.img}" alt="${p.nombre}">
        <div class="descripcion">
          <a href="producto.html?id=${p.id}" style="font-weight: 700; color: var(--tinta); text-decoration: none">${p.nombre}</a><br>
          <span class="texto-suave" style="font-size: 13px">${color.nombre} · Calidad ${calidad.tipo} · ${euros(p.precio_unidad)} / ud.</span>
        </div>
        <div class="contador">
          <button type="button" data-accion="menos" data-linea="${i}" aria-label="Quitar una unidad">−</button>
          <span>${linea.cantidad}</span>
          <button type="button" data-accion="mas" data-linea="${i}" aria-label="Añadir una unidad">+</button>
        </div>
        <span class="total-linea">${euros(p.precio_unidad * linea.cantidad)}</span>
        <button type="button" class="btn-peligro" data-accion="quitar" data-linea="${i}">Eliminar</button>
      </div>`;
  }).join("");
}

function pintarResumen() {
  const t = calcularTotales();
  document.getElementById("resumen-articulos").textContent = `Artículos (${t.unidades})`;
  document.getElementById("resumen-subtotal").textContent = euros(t.subtotal);
  document.getElementById("resumen-envio").textContent = t.unidades ? euros(t.envio) : "—";
  document.getElementById("resumen-total").textContent = euros(t.total);

  const siguiente = document.getElementById("siguiente");
  const textos = { 1: "Tramitar pedido", 2: "Continuar al pago", 3: "Confirmar y pagar" };
  siguiente.textContent = textos[paso] || "";
  siguiente.hidden = paso === 4;
  siguiente.disabled = t.unidades === 0 && paso < 4;
  document.getElementById("atras").hidden = !(paso === 2 || paso === 3);
}

function mostrarPaso(n) {
  paso = n;
  for (let i = 1; i <= 4; i++) {
    document.getElementById("paso-" + i).hidden = i !== n;
  }
  document.querySelectorAll("#pasos li").forEach((li) => {
    const numero = Number(li.dataset.paso);
    li.className = numero === n ? "activo" : numero < n ? "hecho" : "";
    li.querySelector("span").textContent = numero < n ? "✓" : numero;
  });
  pintarResumen();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Comprueba los campos obligatorios del paso 2
function validarEnvio() {
  let valido = true;
  ["envio-nombre", "envio-direccion", "envio-correo"].forEach((id) => {
    const input = document.getElementById(id);
    const campo = input.closest(".campo");
    const error = campo.querySelector(".error");
    let mensaje = "";
    if (input.value.trim() === "") mensaje = "Este campo es obligatorio";
    else if (input.type === "email" && !input.validity.valid) mensaje = "Escribe un correo válido";
    error.textContent = mensaje;
    campo.classList.toggle("con-error", mensaje !== "");
    if (mensaje) valido = false;
  });
  return valido;
}

// Crea un Pedido con los atributos del diagrama y vacía el carrito
function confirmarPedido() {
  const carrito = leerCarrito();
  const t = calcularTotales();
  const usuario = usuarioActual();
  const guardados = leerGuardado("curtidos_pedidos", []);
  const ultimoId = Math.max(...PEDIDOS.map((p) => p.id), ...guardados.map((p) => p.id));

  const pedido = {
    id: ultimoId + 1,
    nombre: "Pedido web",
    fecha_compra: hoy(),
    precio_total: t.total,
    n_articulo: t.unidades,
    desc: carrito.map((l) => buscarPorId(PRODUCTOS, l.id_producto).nombre + " x" + l.cantidad).join(", "),
    id_cliente: usuario ? usuario.id : 7,
    fecha_entrega: "",
    devolucion: "No",
    forma_pago: document.querySelector('input[name="pago"]:checked').value
  };

  guardados.push(pedido);
  guardar("curtidos_pedidos", guardados);
  guardarCarrito([]);

  document.getElementById("texto-confirmacion").innerHTML =
    `Tu pedido <strong>#${pedido.id}</strong> se ha registrado el ${fecha(pedido.fecha_compra)} por un total de <strong>${euros(pedido.precio_total)}</strong>. Te enviaremos un correo con la fecha de entrega.`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Rellena los datos de envío si hay sesión iniciada
  const usuario = usuarioActual();
  if (usuario) {
    document.getElementById("envio-nombre").value = usuario.nombre || "";
    document.getElementById("envio-correo").value = usuario.correo || "";
    document.getElementById("envio-direccion").value = usuario.direccion || "";
  }

  // Botones + / − / Eliminar de cada línea
  document.getElementById("lineas-carrito").addEventListener("click", (evento) => {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton) return;
    const carrito = leerCarrito();
    const linea = carrito[Number(boton.dataset.linea)];
    if (boton.dataset.accion === "mas") linea.cantidad++;
    if (boton.dataset.accion === "menos") linea.cantidad = Math.max(1, linea.cantidad - 1);
    if (boton.dataset.accion === "quitar") carrito.splice(Number(boton.dataset.linea), 1);
    guardarCarrito(carrito);
    pintarLineas();
    pintarResumen();
  });

  document.getElementById("siguiente").addEventListener("click", () => {
    if (paso === 2 && !validarEnvio()) return;
    if (paso === 3) confirmarPedido();
    mostrarPaso(paso + 1);
  });

  document.getElementById("atras").addEventListener("click", () => mostrarPaso(paso - 1));

  pintarLineas();
  mostrarPaso(1);
});
