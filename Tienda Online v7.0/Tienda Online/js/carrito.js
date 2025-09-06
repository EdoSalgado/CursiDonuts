document.addEventListener("DOMContentLoaded", () => {
  const listaCarrito = document.getElementById("lista-carrito");
  const totalSpan = document.querySelector(".total");
  const btnPagar = document.getElementById("pagar-carrito");
  const btnSeguimiento = document.getElementById("ver-seguimiento");
  const cupones = { "CUPON10": 10, "CUPON20": 20, "FREEDONA": 100 };
  let descuentoAplicado = 0;

  // --- Contador del carrito ---
  function actualizarContador() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let totalCantidad = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const carritoLink = document.querySelector(".acciones a[href='carrito.html']");
    if (carritoLink) carritoLink.textContent = `🛒 (${totalCantidad})`;
  }

  actualizarContador();

  // --- Agregar producto al carrito ---
  function agregarAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const existe = carrito.find(item => item.id === producto.id);
    if (existe) {
      existe.cantidad += 1;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
    mostrarCarrito();
  }

  // --- Capturar botones de agregar al carrito ---
  document.querySelectorAll(".agregar-carrito").forEach(btn => {
    btn.addEventListener("click", () => {
      const producto = {
        id: btn.dataset.id,
        nombre: btn.dataset.nombre,
        precio: parseInt(btn.dataset.precio),
        img: btn.dataset.img,
        mensaje: "" // por si no viene de producto_detalle
      };
      agregarAlCarrito(producto);
      alert(`Se agregó "${producto.nombre}" al carrito`);
    });
  });

  // --- Mostrar carrito ---
  function mostrarCarrito() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    listaCarrito.innerHTML = "";
    if (carrito.length === 0) {
      listaCarrito.innerHTML = '<p class="text-muted">Tus productos aparecerán aquí.</p>';
      totalSpan.textContent = "$0";
      return;
    }

    carrito.forEach((item, index) => {
      const div = document.createElement("div");
      div.classList.add("producto");
      div.innerHTML = `
        <img src="${item.img}" alt="${item.nombre}" class="img-producto">
        <div class="detalle">
          <h5>${item.nombre}</h5>
          ${item.mensaje ? `<p class="mensaje"><strong>Mensaje:</strong> ${item.mensaje}</p>` : ""}
        </div>
        <div class="acciones-carrito">
          <span class="precio">$${item.precio}</span>
          <div class="cantidad">
            <button class="btn-cantidad disminuir" data-index="${index}">−</button>
            <input type="text" class="cantidad-input" value="${item.cantidad}" readonly>
            <button class="btn-cantidad aumentar" data-index="${index}">+</button>
          </div>
          <button class="btn-eliminar" data-index="${index}">❌</button>
        </div>
      `;
      listaCarrito.appendChild(div);
    });

    calcularTotal();
    agregarEventos();
  }

  // --- Calcular total ---
  function calcularTotal() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    if (descuentoAplicado > 0) {
      total -= total * descuentoAplicado / 100;
      document.getElementById("mensaje-descuento").textContent =
        `Cupón aplicado: ${descuentoAplicado}% de descuento`;
    }
    totalSpan.textContent = `$${total.toLocaleString()}`;
  }

  // --- Eventos de cantidad y eliminar ---
  function agregarEventos() {
    document.querySelectorAll(".aumentar").forEach(btn => {
      btn.addEventListener("click", () => {
        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        carrito[btn.dataset.index].cantidad++;
        localStorage.setItem("carrito", JSON.stringify(carrito));
        mostrarCarrito();
        actualizarContador();
      });
    });

    document.querySelectorAll(".disminuir").forEach(btn => {
      btn.addEventListener("click", () => {
        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        if (carrito[btn.dataset.index].cantidad > 1) {
          carrito[btn.dataset.index].cantidad--;
        } else {
          carrito.splice(btn.dataset.index, 1);
        }
        localStorage.setItem("carrito", JSON.stringify(carrito));
        mostrarCarrito();
        actualizarContador();
      });
    });

    document.querySelectorAll(".btn-eliminar").forEach(btn => {
      btn.addEventListener("click", () => {
        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        carrito.splice(btn.dataset.index, 1);
        localStorage.setItem("carrito", JSON.stringify(carrito));
        mostrarCarrito();
        actualizarContador();
      });
    });
  }

  // --- Aplicar cupón ---
  const btnDescuento = document.getElementById("aplicar-descuento");
  if (btnDescuento) {
    btnDescuento.addEventListener("click", () => {
      const codigo = document.getElementById("codigo-descuento").value.trim().toUpperCase();
      if (cupones[codigo]) {
        descuentoAplicado = cupones[codigo];
      } else {
        descuentoAplicado = 0;
        document.getElementById("mensaje-descuento").textContent = "Código no válido 😢";
      }
      calcularTotal();
    });
  }

  // --- Pagar y seguimiento ---
  if (btnPagar && btnSeguimiento) {
    btnPagar.addEventListener("click", () => {
      const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
      }

      localStorage.setItem("pedido", JSON.stringify({
        numero: Math.floor(Math.random() * 100000),
        cliente: "Usuario",
        carrito: carrito,
        descuento: descuentoAplicado,
        fecha: new Date()
      }));

      btnSeguimiento.style.display = "block";
      alert("¡Pedido realizado! Ahora puedes ver el seguimiento.");

      localStorage.removeItem("carrito");
      mostrarCarrito();
      actualizarContador();
    });

    btnSeguimiento.addEventListener("click", () => {
      window.location.href = "seguimiento.html";
    });
  }

  mostrarCarrito();
});
