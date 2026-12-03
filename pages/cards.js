// CATALOGO
const catalogo = [
  { titulo: "Collar estrella", precio: 25000, categoria: "collares", descripcion: "Cadena gruesa con enganche de estrella", img: "../imagenes/collar_estrella.jpg" },
  { titulo: "Choker estrellas", precio: 22000, categoria: "collares", descripcion: "Collar con eslabones de estrellas", img: "../imagenes/collar_estrella2.jpg" },
  { titulo: "Colgante estrella", precio: 25000, categoria: "collares", descripcion: "Cadena gruesa con un colgante de estrellas", img: "../imagenes/collar_estrella3.jpg" },
  { titulo: "Collar sol", precio: 22000, categoria: "collares", descripcion: "Cadena combinada con un colgante de sol", img: "../imagenes/collar_sol.jpg" },
  { titulo: "Collar estrellado", precio: 17000, categoria: "collares", descripcion: "Cadena de pequeñas estrellas seguidas", img: "../imagenes/collar_estrella4.jpg" },
  { titulo: "Choker plateado", precio: 19000, categoria: "collares", descripcion: "Collar tipo choker ", img: "../imagenes/collar_chapitas.jpg" },
  { titulo: "Collar broche", precio: 20000, categoria: "collares", descripcion: "Cadena gruesa con un broche", img: "../imagenes/collar_broche.jpg" },
  { titulo: "Collar perla", precio: 20000, categoria: "collares", descripcion: "Cadena combinada con un lado perlado", img: "../imagenes/collar_broche.jpg" },  
  { titulo: "Anillo #1", precio: 7000, categoria: "anillos", descripcion: "Anillo plateado de tres filas", img: "../imagenes/anillo1.jpg" },  
  { titulo: "Anillo #2", precio: 9000, categoria: "anillos", descripcion: "Anillo plateado relugalable", img: "../imagenes/anillo2.jpg" },  
  { titulo: "Anillo #3", precio: 7000, categoria: "anillos", descripcion: "Anillo plateado relugalable", img: "../imagenes/anillo3.jpg" },  
  { titulo: "Anillo #4", precio: 7000, categoria: "anillos", descripcion: "Anillo plateado con un nudo", img: "../imagenes/anillo4.jpg" },  
  { titulo: "Anillo #5", precio: 8000, categoria: "anillos", descripcion: "Anillo plateado noche estrellada", img: "../imagenes/anillo5.jpg" },  
  { titulo: "Anillo #6", precio: 8000, categoria: "anillos", descripcion: "Anillo plateado con cadenas", img: "../imagenes/anillo6.jpg" },  
  { titulo: "Anillo #7", precio: 9000, categoria: "anillos", descripcion: "Anillo plateado de hojas", img: "../imagenes/anillo7.jpg" },  
  { titulo: "Anillo #8", precio: 10000, categoria: "anillos", descripcion: "Anillo plateado gran cadena", img: "../imagenes/anillo8.jpg" },  
  { titulo: "Anillo #9", precio: 7000, categoria: "anillos", descripcion: "Anillo dorado regulable", img: "../imagenes/anillo9.jpg" },  
  { titulo: "Anillo #10", precio: 7000, categoria: "anillos", descripcion: "Anillo dorado zigzag", img: "../imagenes/anillo10.jpg" },  
  { titulo: "Anillo #11", precio: 8000, categoria: "anillos", descripcion: "Anillo dorado cadena", img: "../imagenes/anillo11.jpg" },  
  { titulo: "Anillo #12", precio: 8000, categoria: "anillos", descripcion: "Anillo dorado circulo", img: "../imagenes/anillo12.jpg" },  
  { titulo: "Anillo #13", precio: 8000, categoria: "anillos", descripcion: "Anillo dorado triple", img: "../imagenes/anillo13.jpg" },  
  { titulo: "Anillo #14", precio: 8000, categoria: "anillos", descripcion: "Anillo dorado regulable", img: "../imagenes/anillo14.jpg" },  
];

// funcion para crear las cards
function crearCard (producto) {
  const card = document.createElement("div");
  card.className = "producto"; // agregamos clase para el CSS

  const imagen = document.createElement("img");
  imagen.className = "imgpro"
  imagen.src = producto.img;
  imagen.alt = producto.titulo

  const nombre = document.createElement("h3");
  nombre.textContent = producto.titulo;

  const precio = document.createElement("p");
  precio.textContent = "$" + producto.precio;

  const descripcion = document.createElement("p");
  descripcion.textContent = producto.descripcion;

  const divBoton = document.createElement("div");
  divBoton.className = "compra-contenedor";
  const boton = document.createElement("button");
  divBoton.appendChild(boton)
  boton.textContent = "Agregar al carrito";

  card.appendChild(imagen);
  card.appendChild(nombre);
  card.appendChild(precio);
  card.appendChild(descripcion);
  card.appendChild(divBoton);

  return card;
};

const paginaPrincipal = document.getElementById("best-sellers");

function dibujar(lista) {
  paginaPrincipal.innerHTML = "";
  lista.forEach(producto => {
    paginaPrincipal.appendChild(crearCard(producto));
  });
}

const bestSellers = catalogo.filter(producto => producto.precio < 20000 && producto.categoria === "collares");

dibujar(bestSellers);
