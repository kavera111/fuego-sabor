document.addEventListener("DOMContentLoaded", mostrarCarrito);

function mostrarCarrito() {
  const contenedor = document.getElementById("carrito-items");
  const totalPrecio = document.getElementById("total-precio");
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  contenedor.innerHTML = "";
  let total = 0;

  if (carrito.length === 0) {
    contenedor.innerHTML = `<p class="vacio">🛒 Tu carrito está vacío</p>`;
    totalPrecio.textContent = "$0";
    return;
  }

  carrito.forEach((item, index) => {
    total += item.precio * item.cantidad;

    const div = document.createElement("div");
    div.classList.add("item-carrito");
    div.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <div>
        <h4>${item.nombre}</h4>
        <p>Precio: $${item.precio}</p>
        <p>Cantidad: ${item.cantidad}</p>
      </div>
      <button class="eliminar" onclick="eliminarItem(${index})">❌</button>
    `;
    contenedor.appendChild(div);
  });

  totalPrecio.textContent = `$${total}`;
}

function eliminarItem(index) {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function mostrarPago() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  // 🚫 Validación: no permitir pago si el carrito está vacío
  if (carrito.length === 0) {
    const mensaje = document.getElementById("mensaje-pago");
    mensaje.textContent = "⚠️ No puedes proceder al pago. Tu carrito está vacío.";
    mensaje.style.color = "red";
    mensaje.style.fontWeight = "bold";
    mensaje.style.fontSize = "1.1em";
    return;
  }

  document.getElementById("metodo-pago").classList.toggle("oculto");
}

function confirmarPago(metodo) {
  const mensaje = document.getElementById("mensaje-pago");
  mensaje.textContent = `✅ Pago confirmado con ${metodo}. ¡Gracias por tu compra!`;
  mensaje.style.color = "green";
  mensaje.style.fontWeight = "bold";
  mensaje.style.fontSize = "1.1em";

  localStorage.removeItem("carrito");
  mostrarCarrito();
}
