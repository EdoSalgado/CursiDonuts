// Lista de productos (simulación)
const productos = [
  { id: "1", nombre: "Pastel Jigglypuff", precio: 22000, descripcion: "Un pastel temático decorado con Jigglypuff.", imagen: ["img/1 (1).png","img/1 (1) - copia1.png","img/1 (1) - copia2.png"] },
  { id: "2", nombre: "Malteada Oreo Deluxe", precio: 3500, descripcion: "Malteada cremosa con Oreo.", imagen: ["img/1 (2).png","img/1 (2) - copia1.PNG","img/1 (2) - copia2.PNG"] },
  { id: "3", nombre: "Dona Kirby", precio: 2500, descripcion: "Dona glaseada decorada con Kirby.", imagen: ["img/1 (3).png","img/1 (3) - copia1.png","img/1 (3) - copia2.png"] },
  { id: "4", nombre: "Malteada Pikachu", precio: 3800, descripcion: "Malteada decorada con Pikachu.", imagen: ["img/1 (4).png","img/1 (4) - copia1.png","img/1 (4) - copia2.png"] },
  { id: "5", nombre: "Malteada Minnie", precio: 3800, descripcion: "Malteada inspirada en Minnie Mouse.", imagen: ["img/1 (5).png","img/1 (5) - copia1.png","img/1 (5) - copia2.png"] },
  { id: "6", nombre: "Hotcake Mickey con Frutas", precio: 3500, descripcion: "Hotcake con forma de Mickey y frutas.", imagen: ["img/1 (6).png","img/1 (6) - copia1.png","img/1 (6) - copia2.png"] },
  { id: "7", nombre: "Pastel Unicornio", precio: 23000, descripcion: "Pastel mágico de unicornio.", imagen: ["img/1 (7).png","img/1 (7) - copia1.png","img/1 (7) - copia2.png"] },
  { id: "8", nombre: "Banana Split Encantado", precio: 3900, descripcion: "Banana split con helado y chocolate.", imagen: ["img/1 (8).png","img/1 (8) - copia1.png","img/1 (8) - copia2.png"] },
];

function cargarProducto() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const producto = productos.find(p => p.id === productId);
  if (!producto) return;

  // Info del producto
  document.querySelector(".info-producto h1").textContent = producto.nombre;
  document.querySelector(".info-producto .precio").textContent = "$" + producto.precio.toLocaleString();
  document.querySelector(".info-producto .descripcion").textContent = producto.descripcion;

  // Imagen principal
  const imgPrincipal = document.querySelector(".imagen-principal img");
  imgPrincipal.src = producto.imagen[0];

  // Miniaturas
  const galeria = document.querySelector(".miniaturas");
  galeria.innerHTML = "";
  producto.imagen.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    if (i === 0) img.classList.add("active");
    galeria.appendChild(img);

    img.addEventListener("click", () => {
      imgPrincipal.src = src;
      document.querySelectorAll(".miniaturas img").forEach(i => i.classList.remove("active"));
      img.classList.add("active");
    });
  });

  // Botón añadir al carrito
  const btnCarrito = document.querySelector(".btn-carrito");
  btnCarrito.addEventListener("click", () => {
    const cantidad = parseInt(document.querySelector("#cantidad").value);
    const mensaje = document.querySelector("#mensaje-cliente").value;

    const productoCarrito = {
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: cantidad,
      img: imgPrincipal.src,
      mensaje: mensaje
    };

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const index = carrito.findIndex(p => p.id === productoCarrito.id);
    if (index !== -1) {
      carrito[index].cantidad += cantidad;
      carrito[index].mensaje = mensaje; // actualizar mensaje
    } else {
      carrito.push(productoCarrito);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert("Producto añadido al carrito ✅");
    actualizarCarritoContador();
  });
}

// Contador en header
function actualizarCarritoContador() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  const carritoHeader = document.querySelector(".acciones a[href='carrito.html']");
  carritoHeader.textContent = `🛒 (${total})`;
}

window.addEventListener("DOMContentLoaded", () => {
  cargarProducto();
  actualizarCarritoContador();
});
