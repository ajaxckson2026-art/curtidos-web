/* Formulario de contacto con validación */

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-contacto");
  const enviado = document.getElementById("mensaje-enviado");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let valido = true;

    formulario.querySelectorAll("[required]").forEach((campoInput) => {
      const campo = campoInput.closest(".campo");
      let mensaje = "";
      if (campoInput.value.trim() === "") mensaje = "Este campo es obligatorio";
      else if (campoInput.type === "email" && !campoInput.validity.valid) mensaje = "Escribe un correo válido";
      campo.querySelector(".error").textContent = mensaje;
      campo.classList.toggle("con-error", mensaje !== "");
      if (mensaje) valido = false;
    });

    const acepto = document.getElementById("c-acepto").checked;
    document.getElementById("c-error-acepto").textContent = acepto ? "" : "Tienes que aceptar la política de privacidad";
    if (!acepto) valido = false;

    if (!valido) return;

    // Aquí se enviaría el mensaje al servidor (fetch a un PHP, por ejemplo)
    formulario.hidden = true;
    enviado.hidden = false;
  });

  document.getElementById("otro-mensaje").addEventListener("click", () => {
    formulario.reset();
    formulario.hidden = false;
    enviado.hidden = true;
  });
});
