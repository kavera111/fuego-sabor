const searchInput = document.getElementById('search');
const platos = document.querySelectorAll('.plato');

searchInput.addEventListener('keyup', function() {
  const texto = this.value.toLowerCase();
  platos.forEach(plato => {
    const nombre = plato.querySelector('h3').textContent.toLowerCase();
    plato.style.display = nombre.includes(texto) ? 'block' : 'none';
  });
});
