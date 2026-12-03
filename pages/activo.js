// conocer en que pagina estamos
const enlaces = document.querySelectorAll("nav a:not(.logo)"); 

enlaces.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("activo");
  }
});