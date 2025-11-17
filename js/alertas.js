// alertas.js
function mostrarAlerta(mensaje, tipo = "info") {
  // Crear el contenedor si no existe
  let contenedor = document.querySelector(".alertas-contenedor");
  if (!contenedor) {
    contenedor = document.createElement("div");
    contenedor.classList.add("alertas-contenedor");
    document.body.appendChild(contenedor);
  }

  // Crear alerta
  const alerta = document.createElement("div");
  alerta.classList.add("alerta");
  alerta.textContent = mensaje;

  // Colores según tipo
  if (tipo === "error") {
    alerta.classList.add("alerta-error");
  } else {
    alerta.classList.add("alerta-info");
  }

  contenedor.appendChild(alerta);

  // Animación de entrada
  setTimeout(() => {
    alerta.classList.add("mostrar");
  }, 100);

  // Quitar después de 3 segundos
  setTimeout(() => {
    alerta.classList.remove("mostrar");
    setTimeout(() => alerta.remove(), 300);
  }, 3000);
}
