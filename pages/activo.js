// conocer en que pagina estamos
const enlaces = document.querySelectorAll("nav a:not(.logo)"); // Cambiá "nav a" si tus links están en otra etiqueta o clase

enlaces.forEach(link => {
  // Si el href del enlace coincide con la dirección actual de la página
  if (link.href === window.location.href) {
    link.classList.add("activo");
  }
});