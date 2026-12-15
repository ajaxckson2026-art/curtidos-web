/* Entrar y crear cuenta.
   OJO: es una simulación en el navegador. En la web real el
   correo y la contraseña se comprueban en el servidor y la
   contraseña se guarda cifrada en la tabla Usuario. */

function mostrarError(input, mensaje) {
  const campo = input.closest(".campo");
  campo.querySelector(".error").textContent = mensaje;
  campo.classList.toggle("con-error", mensaje !== "");
  return mensaje === "";
}

// Devuelve true si todos los campos obligatorios del formulario están bien
function validarFormulario(formulario) {
  let valido = true;
  formulario.querySelectorAll("input[required]").forEach((input) => {
    let mensaje = "";
    if (input.value.trim() === "") mensaje = "Este campo es obligatorio";
    else if (input.type === "email" && !input.validity.valid) mensaje = "Escribe un correo válido";
    else if (input.minLength > 0 && input.value.length < input.minLength) mensaje = `Mínimo ${input.minLength} caracteres`;
    if (!mostrarError(input, mensaje)) valido = false;
  });
  return valido;
}

function todosLosUsuarios() {
  return USUARIOS.concat(leerGuardado("curtidos_usuarios_registrados", []));
}

function cambiarModo(modo) {
  const registro = modo === "registro";
  document.getElementById("form-entrar").hidden = registro;
  document.getElementById("form-registro").hidden = !registro;
  document.getElementById("tab-entrar").classList.toggle("activo", !registro);
  document.getElementById("tab-registro").classList.toggle("activo", registro);
}

document.addEventListener("DOMContentLoaded", () => {
  cambiarModo(parametro("modo") === "registro" ? "registro" : "entrar");
  document.getElementById("tab-entrar").addEventListener("click", () => cambiarModo("entrar"));
  document.getElementById("tab-registro").addEventListener("click", () => cambiarModo("registro"));

  // Entrar
  document.getElementById("form-entrar").addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!validarFormulario(evento.target)) return;

    const inputCorreo = document.getElementById("l-correo");
    const correo = inputCorreo.value.trim().toLowerCase();
    const usuario = todosLosUsuarios().find((u) => u.correo.toLowerCase() === correo);
    if (!usuario) {
      mostrarError(inputCorreo, "No hay ninguna cuenta con este correo");
      return;
    }
    guardar("curtidos_usuario", usuario);
    window.location.href = usuario.tipo === "Admin" ? "admin.html" : "cuenta.html";
  });

  // Crear cuenta: crea un Usuario nuevo de tipo Cliente
  document.getElementById("form-registro").addEventListener("submit", (evento) => {
    evento.preventDefault();
    let valido = validarFormulario(evento.target);

    const acepto = document.getElementById("r-acepto").checked;
    document.getElementById("error-acepto").textContent = acepto ? "" : "Tienes que aceptar las condiciones";
    if (!acepto) valido = false;

    const inputCorreo = document.getElementById("r-correo");
    if (todosLosUsuarios().some((u) => u.correo.toLowerCase() === inputCorreo.value.trim().toLowerCase())) {
      mostrarError(inputCorreo, "Ya existe una cuenta con este correo");
      valido = false;
    }
    if (!valido) return;

    const registrados = leerGuardado("curtidos_usuarios_registrados", []);
    const nuevo = {
      id: Math.max(...todosLosUsuarios().map((u) => u.id)) + 1,
      nombre: document.getElementById("r-nombre").value.trim(),
      tel: document.getElementById("r-tel").value.trim(),
      fecha_nacimiento: document.getElementById("r-nacimiento").value,
      direccion: document.getElementById("r-direccion").value.trim(),
      desc: document.getElementById("r-desc").value.trim(),
      correo: inputCorreo.value.trim(),
      pais: document.getElementById("r-pais").value,
      tipo: "Cliente"
    };
    registrados.push(nuevo);
    guardar("curtidos_usuarios_registrados", registrados);
    guardar("curtidos_usuario", nuevo);
    window.location.href = "cuenta.html";
  });
});
