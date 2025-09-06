// --- Datos de noticias ---
const noticias = {
  1: {
    titulo: "🎉 SE VIENE EL 18 🎉",
    fecha: "Publicado el 1 de septiembre de 2025",
    imagen: "img/chile 2 (2).png",
    contenido: `
      Este mes de septiembre queremos celebrar contigo nuestras <strong>Fiestas Patrias</strong><br><br>
      Por eso lanzamos <span class="oferta">descuentos especiales desde un 18%</span> en todos nuestros productos:
      desde el clásico donut glaseado hasta combos familiares irresistibles. 🎊
    `,
    lista: [
      "🎊 Descuentos desde un 18% en toda la tienda",
      "🥟 Donas edición especial con diseños chilenos",
      "🍷 Combos 2x1 en bebidas seleccionadas",
      "🎁 Promociones exclusivas solo por esta semana"
    ],
    enlace: "productos.html"
  },
  2: {
    titulo: "🎃 CURSI O TRUCO 👻",
    fecha: "Publicado el 10 de octubre de 2025",
    imagen: "img/Halloween.png",
    contenido: `
      Octubre llegó cargado de magia, dulces y sorpresas. <br><br>
      En <strong>CursiDonuts</strong> hemos preparado una colección <span class="oferta">terroríficamente deliciosa</span>
      para que disfrutes de Halloween con estilo y mucho sabor. 🎃
    `,
    lista: [
      "👻 Donas edición limitada con diseños de calabazas y fantasmas",
      "🍫 Coberturas especiales de chocolate oscuro y naranja",
      "🧛‍♂️ Caja “Cursi o Truco” con 12 donas variadas",
      "🎁 Concurso en redes sociales: gana productos gratis"
    ],
    enlace: "productos.html"
  }
};

// --- Función para obtener parámetros de la URL ---
function getParametro(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// --- Cargar noticia ---
document.addEventListener("DOMContentLoaded", () => {
  const id = getParametro("id"); // ejemplo: noticia.html?id=1
  const noticia = noticias[id];

  if (noticia) {
    document.getElementById("titulo").innerHTML = noticia.titulo;
    document.getElementById("fecha").innerText = noticia.fecha;
    document.getElementById("imagen").src = noticia.imagen;
    document.getElementById("contenido").innerHTML = noticia.contenido;

    // Lista dinámica
    const lista = document.getElementById("lista");
    lista.innerHTML = "";
    noticia.lista.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      lista.appendChild(li);
    });

    // Botón
    document.getElementById("boton").href = noticia.enlace;
  } else {
    document.querySelector(".noticia").innerHTML = "<h2>Noticia no encontrada</h2>";
  }
});
