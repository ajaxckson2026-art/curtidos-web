/* Mi cuenta: datos del Usuario y sus Pedidos */

// Sin sesión iniciada se muestra el cliente de ejemplo (id 7)
const usuario = usuarioActual() || buscarPorId(USUARIOS, 7);

function pedidosDelUsuario() {
  const guardados = leerGuardado("curtidos_pedidos", []);
  const devoluciones = leerGuardado("curtidos_devoluciones", []);
  return PEDIDOS.concat(guardados)
    .filter((p) => p.id_cliente === usuario.id)
    .map((p) => (devoluciones.includes(p.id) ? { ...p, devolucion: "Solicitada" } : p))
    .sort((a, b) => b.id - a.id);
}

function pintarDatos() {
  document.getElementById("saludo").textContent = "Hola, " + usuario.nombre.split(" ")[0];
  document.getElementById("tipo-usuario").textContent = "Tipo: " + usuario.tipo;

  const filas = [
    ["Nombre", usuario.nombre],
    ["Correo", usuario.correo],
    ["Teléfono", usuario.tel],
    ["Dirección", usuario.direccion],
    ["País", usuario.pais],
    ["Fecha de nacimiento", fecha(usuario.fecha_nacimiento)],
    ["Descripción", usuario.desc]
  ];
  document.getElementById("datos-usuario").innerHTML = filas.map(([etiqueta, valor]) => `
    <div>
      <dt class="texto-suave" style="font-size: 13px">${etiqueta}</dt>
      <dd style="margin: 2px 0 0; font-weight: 600">${valor || "—"}</dd>
    </div>`).join("");
}

function pintarPedidos() {
  const pedidos = pedidosDelUsuario();
  document.getElementById("numero-pedidos").textContent = pedidos.length + " pedidos";

  document.getElementById("tabla-pedidos").innerHTML = pedidos.map((p) => {
    const entregado = p.fecha_entrega !== "";
    let devolucion;
    if (p.devolucion === "Solicitada") {
      devolucion = '<span class="estado naranja">Devolución solicitada</span>';
    } else if (entregado) {
      devolucion = `<button type="button" class="btn btn-secundario" style="min-height: 38px; font-size: 13px; padding: 0 12px" data-devolver="${p.id}">Solicitar devolución</button>`;
    } else {
      devolucion = '<span class="estado">No disponible aún</span>';
    }
    return `
      <tr>
        <td><strong>#${p.id}</strong></td>
        <td><strong>${p.nombre}</strong><br><span class="texto-suave" style="font-size: 13px">${p.desc}</span></td>
        <td>${fecha(p.fecha_compra)}</td>
        <td>${entregado ? fecha(p.fecha_entrega) : "En preparación"}</td>
        <td style="text-align: right">${p.n_articulo}</td>
        <td style="text-align: right"><strong>${euros(p.precio_total)}</strong></td>
        <td>${devolucion}</td>
      </tr>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  pintarDatos();
  pintarPedidos();

  document.getElementById("tabla-pedidos").addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-devolver]");
    if (!boton) return;
    const devoluciones = leerGuardado("curtidos_devoluciones", []);
    devoluciones.push(Number(boton.dataset.devolver));
    guardar("curtidos_devoluciones", devoluciones);
    pintarPedidos();
  });

  document.getElementById("cerrar-sesion").addEventListener("click", () => {
    try { localStorage.removeItem("curtidos_usuario"); } catch (e) {}
    window.location.href = "index.html";
  });
});
