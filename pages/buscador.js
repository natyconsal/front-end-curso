const contenedorCollares = document.getElementById("collares");
const buscador = document.getElementById("buscador");
const soloCollares = catalogo.filter(producto => producto.categoria === "collares");

// creamos una funcion que vacía el contenedor y crea una card por cada producto de la lista recibida
function dibujar(lista) {
  contenedorCollares.innerHTML = "";
  lista.forEach(producto => {
    contenedorCollares.appendChild(crearCard(producto));
  });
}

// el buscador llama a esa función con una lista filtrada cada vez que cambia el texto.
buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase();

  const filtrados = soloCollares.filter(producto => {
    return producto.titulo.toLowerCase().includes(texto);
  })
  dibujar(filtrados)
});

dibujar(soloCollares);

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
