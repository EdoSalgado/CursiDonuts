document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  // Crear contenedores de error dinámicamente
  function crearError(elemento) {
    let errorDiv = document.createElement("div");
    errorDiv.classList.add("error");
    errorDiv.style.color = "red";
    errorDiv.style.fontSize = "14px";
    elemento.parentNode.insertBefore(errorDiv, elemento.nextSibling);
    return errorDiv;
  }

  const errorEmail = crearError(email);
  const errorPassword = crearError(password);

  // Validación del correo
  function validarEmail() {
    const valor = email.value.trim();
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (valor === "") {
      errorEmail.textContent = "El correo es obligatorio.";
      return false;
    } else if (!regexCorreo.test(valor)) {
      errorEmail.textContent = "Ingrese un correo electrónico válido.";
      return false;
    }
    errorEmail.textContent = "";
    return true;
  }

  // Validación de la contraseña
  function validarPassword() {
    const valor = password.value.trim();
    if (valor === "") {
      errorPassword.textContent = "La contraseña es obligatoria.";
      return false;
    } else if (valor.length < 6) {
      errorPassword.textContent = "La contraseña debe tener al menos 6 caracteres.";
      return false;
    }
    errorPassword.textContent = "";
    return true;
  }

  // Validación en tiempo real
  email.addEventListener("input", validarEmail);
  password.addEventListener("input", validarPassword);

  // Validación al enviar
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Evita el envío
    const esEmailValido = validarEmail();
    const esPasswordValido = validarPassword();

    if (esEmailValido && esPasswordValido) {
      alert("Inicio de sesión exitoso ✅");
      form.reset();
    } else {
      alert("Por favor, corrige los errores antes de ingresar.");
    }
  });
});
