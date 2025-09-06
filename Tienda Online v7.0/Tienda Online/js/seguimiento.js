document.addEventListener("DOMContentLoaded", () => {
  const numeroPedido = document.getElementById("numero-pedido");
  const nombreCliente = document.getElementById("nombre-cliente");
  const totalPedido = document.getElementById("total-pedido");

  // --- Cargar pedido desde localStorage ---
  const pedido = JSON.parse(localStorage.getItem("pedido"));
  if(pedido){
    // Mostrar número de pedido
    numeroPedido.textContent = pedido.numero || Math.floor(Math.random()*100000);
    // Mostrar cliente
    nombreCliente.textContent = pedido.cliente || "Usuario";
    // Mostrar total con descuento ya aplicado
    let total = pedido.carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
    if(pedido.descuento) total -= total * pedido.descuento / 100;
    totalPedido.textContent = `$${total.toLocaleString()}`;
  }

  // --- Contador de carrito ---
  const contador = document.getElementById("contador-carrito");
  const carritoActual = JSON.parse(localStorage.getItem("carrito")) || [];
  let totalCantidad = carritoActual.reduce((sum, item) => sum + item.cantidad, 0);
  if(contador) contador.textContent = totalCantidad;
});
