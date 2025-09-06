document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const correo2 = document.getElementById("correo2");
  const password = document.getElementById("password");
  const password2 = document.getElementById("password2");
  const telefono = document.getElementById("telefono");
  const region = document.getElementById("region");
  const comuna = document.getElementById("comuna");

  // Crear contenedores de error dinámicamente
  function crearError(elemento) {
    let errorDiv = document.createElement("div");
    errorDiv.classList.add("error");
    errorDiv.style.color = "red";
    errorDiv.style.fontSize = "14px";
    elemento.parentNode.insertBefore(errorDiv, elemento.nextSibling);
    return errorDiv;
  }

  const errorNombre = crearError(nombre);
  const errorCorreo = crearError(correo);
  const errorCorreo2 = crearError(correo2);
  const errorPassword = crearError(password);
  const errorPassword2 = crearError(password2);
  const errorTelefono = crearError(telefono);
  const errorRegion = crearError(region);
  const errorComuna = crearError(comuna);

  // Validaciones
  function validarNombre() {
    const valor = nombre.value.trim();
    if (valor === "") {
      errorNombre.textContent = "El nombre es obligatorio.";
      return false;
    } else if (valor.length < 3) {
      errorNombre.textContent = "El nombre debe tener al menos 3 caracteres.";
      return false;
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor)) {
      errorNombre.textContent = "El nombre solo debe contener letras y espacios.";
      return false;
    }
    errorNombre.textContent = "";
    return true;
  }

  function validarCorreo() {
    const valor = correo.value.trim();
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (valor === "") {
      errorCorreo.textContent = "El correo es obligatorio.";
      return false;
    } else if (!regexCorreo.test(valor)) {
      errorCorreo.textContent = "Ingrese un correo electrónico válido.";
      return false;
    }
    errorCorreo.textContent = "";
    return true;
  }

  function validarCorreo2() {
    if (correo2.value.trim() === "") {
      errorCorreo2.textContent = "Confirme el correo electrónico.";
      return false;
    } else if (correo2.value.trim() !== correo.value.trim()) {
      errorCorreo2.textContent = "Los correos no coinciden.";
      return false;
    }
    errorCorreo2.textContent = "";
    return true;
  }

  function validarPassword() {
    const valor = password.value.trim();
    const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (valor === "") {
      errorPassword.textContent = "La contraseña es obligatoria.";
      return false;
    } else if (!regexPassword.test(valor)) {
      errorPassword.textContent = "Debe tener al menos 6 caracteres, una letra y un número.";
      return false;
    }
    errorPassword.textContent = "";
    return true;
  }

  function validarPassword2() {
    if (password2.value.trim() === "") {
      errorPassword2.textContent = "Confirme la contraseña.";
      return false;
    } else if (password2.value.trim() !== password.value.trim()) {
      errorPassword2.textContent = "Las contraseñas no coinciden.";
      return false;
    }
    errorPassword2.textContent = "";
    return true;
  }

  function validarTelefono() {
    const valor = telefono.value.trim();
    if (valor !== "" && !/^[0-9]{8,12}$/.test(valor)) {
      errorTelefono.textContent = "El teléfono debe contener entre 8 y 12 dígitos.";
      return false;
    }
    errorTelefono.textContent = "";
    return true;
  }

  function validarRegion() {
    if (region.value === "") {
      errorRegion.textContent = "Seleccione una región.";
      return false;
    }
    errorRegion.textContent = "";
    return true;
  }

  function validarComuna() {
    if (comuna.value === "") {
      errorComuna.textContent = "Seleccione una comuna.";
      return false;
    }
    errorComuna.textContent = "";
    return true;
  }

  // Validación en tiempo real
  nombre.addEventListener("input", validarNombre);
  correo.addEventListener("input", validarCorreo);
  correo2.addEventListener("input", validarCorreo2);
  password.addEventListener("input", validarPassword);
  password2.addEventListener("input", validarPassword2);
  telefono.addEventListener("input", validarTelefono);
  region.addEventListener("change", validarRegion);
  comuna.addEventListener("change", validarComuna);

  // Validación al enviar
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Evita el envío si hay errores
    const esValido =
      validarNombre() &&
      validarCorreo() &&
      validarCorreo2() &&
      validarPassword() &&
      validarPassword2() &&
      validarTelefono() &&
      validarRegion() &&
      validarComuna();

    if (esValido) {
      alert("Registro exitoso ✅");
      form.reset();
    } else {
      alert("Por favor, corrija los errores antes de continuar.");
    }
  });
});
