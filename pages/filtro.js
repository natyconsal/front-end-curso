const contenedorAnillos = document.getElementById("anillos");
const soloAnillos = catalogo.filter(producto => producto.categoria === "anillos");
const filtro = document.getElementById("filtro-categoria");

// Carga inicial solo con anillos
dibujar(soloAnillos);


function dibujar(lista) {
  contenedorAnillos.innerHTML = "";
  lista.forEach(producto => {
    contenedorAnillos.appendChild(crearCard(producto));
  });
}

filtro.addEventListener("change", () => {
  const color = filtro.value.toLowerCase();

  if (color === "todas") {
    dibujar(soloAnillos);
  } else {
    dibujar(soloAnillos.filter(p => p.descripcion.toLowerCase().includes(color)));
  }
});

// Carga inicial solo con anillos
dibujar(soloAnillos);

// primera card, su boton cambia de color
document.addEventListener("DOMContentLoaded", () => {
  const primera = document.querySelector(".producto");
  let contador = 0;

  while (contador < 10){
    setTimeout(() => {
      primera.classList.toggle("resaltada");    
    }, contador * 1000);

    contador ++; //para que no sea un bucle infinito
  }
});
