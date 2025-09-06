// js/productos.js
document.addEventListener("DOMContentLoaded", () => {
  try {
    const filtroPrecio = document.getElementById("filtro-precio");
    const filtroTamano = document.getElementById("filtro-tamano");
    const btnFiltros = document.getElementById("aplicar-filtros");
    const grid = document.getElementById("grid-productos"); // ✅ debe existir en HTML
    const productosNode = Array.from(grid.querySelectorAll(".producto"));

    // --- Utilidad: convertir string con $ o puntos en número ---
    function toNumber(v) {
      if (!v) return 0;
      return Number(String(v).replace(/[^\d]/g, "")) || 0;
    }

    // --- FILTRAR PRODUCTOS ---
    function filtrarProductos() {
      const precioSeleccionado = filtroPrecio.value;
      const tamanoSeleccionado = filtroTamano.value;

      productosNode.forEach(prod => {
        const precio = toNumber(prod.dataset.precio);
        const tamano = prod.dataset.tamano || "";
        let mostrar = true;

        // Filtro por precio
        if (precioSeleccionado === "bajo" && precio >= 3000) mostrar = false;
        if (precioSeleccionado === "medio" && (precio < 3000 || precio > 10000)) mostrar = false;
        if (precioSeleccionado === "alto" && precio <= 10000) mostrar = false;

        // Filtro por tamaño
        if (tamanoSeleccionado && tamanoSeleccionado !== tamano) mostrar = false;

        prod.style.display = mostrar ? "" : "none";
      });
    }

    // --- TOAST (mensaje flotante) ---
    function showToast(text) {
      const t = document.createElement("div");
      t.className = "toast";
      t.textContent = text;
      document.body.appendChild(t);
      void t.offsetWidth; // forzar reflow
      t.classList.add("show");
      setTimeout(() => {
        t.classList.remove("show");
        setTimeout(() => t.remove(), 300);
      }, 1400);
    }

    // --- ACTUALIZAR CONTADOR DEL HEADER ---
    function actualizarContador() {
      const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      const totalCantidad = carrito.reduce((s, it) => s + (it.cantidad || 0), 0);
      const carritoLink = document.querySelector('.acciones a[href="carrito.html"]') ||
                          Array.from(document.querySelectorAll('.acciones a')).find(a => a.href && a.href.includes("carrito"));
      if (carritoLink) carritoLink.textContent = `🛒 (${totalCantidad})`;
      const contadorSpan = document.getElementById("contador-carrito");
      if (contadorSpan) contadorSpan.textContent = totalCantidad;
    }

    // --- AGREGAR PRODUCTO AL CARRITO ---
    function agregarAlCarritoDesdeBoton(btn) {
      const id = btn.dataset.id;
      const nombre = btn.dataset.nombre;
      const precio = toNumber(btn.dataset.precio);
      const img = btn.dataset.img;
      const tarjeta = btn.closest(".producto");
      const mensajeEl = tarjeta ? tarjeta.querySelector(".mensaje-producto") : null;
      const mensaje = mensajeEl ? mensajeEl.value.trim() : "";

      let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      const idx = carrito.findIndex(i => i.id === id);
      if (idx >= 0) {
        carrito[idx].cantidad = (carrito[idx].cantidad || 0) + 1;
        if (mensaje) carrito[idx].mensaje = mensaje;
      } else {
        carrito.push({ id, nombre, precio, img, cantidad: 1, mensaje: mensaje || "" });
      }
      localStorage.setItem("carrito", JSON.stringify(carrito));
      actualizarContador();
      showToast(`${nombre} agregado al carrito ✅`);
    }

    // --- EVENTOS ---
    // Filtrar al cambiar selects o al botón
    filtroPrecio.addEventListener("change", filtrarProductos);
    filtroTamano.addEventListener("change", filtrarProductos);
    btnFiltros.addEventListener("click", filtrarProductos);

    // Delegación para botones "Agregar al carrito"
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".agregar-carrito");
      if (!btn) return;
      e.preventDefault();
      try {
        agregarAlCarritoDesdeBoton(btn);
      } catch (err) {
        console.error("Error al agregar al carrito:", err);
        alert("Error al agregar al carrito (ver consola).");
      }
    });

    // --- Inicialización ---
    actualizarContador();
    filtrarProductos();
    console.log("productos.js cargado correctamente ✅");

  } catch (err) {
    console.error("productos.js error:", err);
  }
});
