// CATALOGO
const catalogo = [
  { titulo: "Collar estrella", precio: 25000, categoria: "collares", descripcion: "Cadena gruesa con enganche de estrella", img: "../imagenes/collar_estrella.jpg" },
  { titulo: "Collar estrellas", precio: 22000, categoria: "collares", descripcion: "Collar con eslabones de estrellas tipo choker", img: "../imagenes/collar_estrella2.jpg" },
  { titulo: "Colgante estrella", precio: 250000, categoria: "collares", descripcion: "Cadena gruesa con un colgante de estrellas", img: "../imagenes/collar_estrella3.jpg" },
  { titulo: "Collar sol", precio: 22000, categoria: "collares", descripcion: "Cadena combinada con un colgante de sol", img: "../imagenes/collar_sol.jpg" },
];

const contenedorContenedor = document.getElementById("collares");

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
  

  if (producto.precio > 100000){
    card.classList.add("destacada");
  }

  return card;
};

// forEach para que las cards aparezcan en el HTML

catalogo.forEach(producto => {
  if (producto.categoria === "collares") {
  const tarjeta = crearCard(producto);
  contenedorContenedor.appendChild(tarjeta);
  }
});