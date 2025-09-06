document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".btn-ver");

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const id = boton.getAttribute("data-id");
      // Redirigir a la noticia correspondiente
      window.location.href = `noticia.html?id=${id}`;
    });
  });
});
