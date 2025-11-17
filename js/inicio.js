document.addEventListener("DOMContentLoaded", () => {
  const contenido = document.querySelector(".contenido");
  contenido.style.opacity = 0;
  contenido.style.transform = "translateY(30px)";
  setTimeout(() => {
    contenido.style.transition = "all 1s ease";
    contenido.style.opacity = 1;
    contenido.style.transform = "translateY(0)";
  }, 200);
});
