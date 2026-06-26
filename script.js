const contenedorProductos = document.getElementById("contenedor-productos");
const lista = document.getElementById("lista");
const total = document.getElementById("total");
const botonVaciar = document.getElementById("vaciar-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const mensajeCarrito = document.getElementById("mensaje-carrito");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

fetch("./productos.json")
  .then((response) => response.json())
  .then((productos) => {
    mostrarProductos(productos);
  });

function mostrarProductos(productos) {
  contenedorProductos.innerHTML = "";

  productos.forEach((producto) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio}</p>
      <button onclick="agregarAlCarrito(${producto.id}, '${producto.nombre}', ${producto.precio}, '${producto.imagen}')">
        Agregar
      </button>
    `;

    contenedorProductos.appendChild(card);
  });
}

function agregarAlCarrito(id, nombre, precio, imagen) {
  const productoExistente = carrito.find((producto) => producto.id === id);

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    carrito.push({
      id: id,
      nombre: nombre,
      precio: precio,
      imagen: imagen,
      cantidad: 1
    });
  }

    guardarCarrito();
    mostrarCarrito();
    mostrarToast();
}

function mostrarCarrito() {
  lista.innerHTML = "";

  carrito.forEach((producto) => {
    const item = document.createElement("li");

    item.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" class="img-carrito">
      <span>${producto.nombre}</span>
      <span>$${producto.precio}</span>
      <button onclick="restarCantidad(${producto.id})">-</button>
      <span>${producto.cantidad}</span>
      <button onclick="sumarCantidad(${producto.id})">+</button>
      <button onclick="eliminarProducto(${producto.id})">Eliminar</button>
    `;

    lista.appendChild(item);
  });

  calcularTotal();
  actualizarContador();
}

function sumarCantidad(id) {
  const producto = carrito.find((producto) => producto.id === id);
  producto.cantidad++;

  guardarCarrito();
  mostrarCarrito();
}

function restarCantidad(id) {
  const producto = carrito.find((producto) => producto.id === id);

  if (producto.cantidad > 1) {
    producto.cantidad--;
  } else {
    eliminarProducto(id);
    return;
  }

  guardarCarrito();
  mostrarCarrito();
}

function eliminarProducto(id) {
  carrito = carrito.filter((producto) => producto.id !== id);

  guardarCarrito();
  mostrarCarrito();
}

function calcularTotal() {
  const totalCompra = carrito.reduce((acumulador, producto) => {
    return acumulador + producto.precio * producto.cantidad;
  }, 0);

  total.textContent = totalCompra.toFixed(2);
}

function actualizarContador() {
  const cantidadTotal = carrito.reduce((acumulador, producto) => {
    return acumulador + producto.cantidad;
  }, 0);

  contadorCarrito.textContent = cantidadTotal;
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

botonVaciar.addEventListener("click", () => {
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
});

function mostrarToast() {
  mensajeCarrito.classList.add("mostrar");

  setTimeout(() => {
    mensajeCarrito.classList.remove("mostrar");
  }, 2000);
}
mostrarCarrito();

const formulario = document.getElementById("formulario");

window.addEventListener("pageshow", () => {
  formulario.reset();
});