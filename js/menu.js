// Datos de ejemplo de los productos
const salchipapas = [
  { nombre: "Salchipapa Clásica", precio: 12000, imagen: "img/salchipapa1-convertido-a-800x600.jpeg" },
  { nombre: "Salchipapa Mixta", precio: 15000, imagen: "img/salchipapa2-convertido-a-800x600.jpeg" },
  { nombre: "Salchipapa Ranchera", precio: 16000, imagen: "img/salchipapa3-convertido-a-800x600.jpeg" },
  { nombre: "Salchipapa Full", precio: 18000, imagen: "img/salchipapa4-convertido-a-800x600.jpeg" }
];

const salvajadas = [
  { nombre: "Salvajada Clásica", precio: 20000, imagen: "img/salvajada1-convertido-a-800x600.jpeg" },
  { nombre: "Salvajada BBQ", precio: 22000, imagen: "img/salvajada2-convertido-a-800x600.jpeg" },
  { nombre: "Salvajada Especial", precio: 24000, imagen: "img/salvajada3-convertido-a-800x600.jpeg" },
  { nombre: "Salvajada Full", precio: 26000, imagen: "img/salvajada4-convertido-a-800x600.jpeg" }
];

function mostrarMenu() {
  mostrarCategoria("menu-salchipapas", salchipapas);
  mostrarCategoria("menu-salvajadas", salvajadas);
}

function mostrarCategoria(id, productos) {
  const contenedor = document.getElementById(id);
  productos.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>$${p.precio}</p>
      <button onclick="agregarAlCarrito('${p.nombre}', ${p.precio}, '${p.imagen}', this)">Agregar al carrito</button>
      <div class='mensaje'>${p.nombre} agregada ✅</div>
    `;
    contenedor.appendChild(card);
  });
}

function agregarAlCarrito(nombre, precio, imagen, boton) {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const existente = carrito.find(item => item.nombre === nombre);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ nombre, precio, imagen, cantidad: 1 });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));

  const mensaje = boton.nextElementSibling;
  mensaje.style.display = "block";
  setTimeout(() => mensaje.style.display = "none", 1500);
}

mostrarMenu();
