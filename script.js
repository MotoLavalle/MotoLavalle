function buscarProducto() {
    let texto = document.getElementById("busqueda").value.toLowerCase();
    let productos = document.querySelectorAll(".producto");

    productos.forEach(producto => {
        let nombre = producto.textContent.toLowerCase();

        if (nombre.includes(texto)) {
            producto.style.display = "";
        } else {
            producto.style.display = "none";
        }
    });
} 
let carrito = [];

const botonesCarrito = document.querySelectorAll(".agregar-carrito");

botonesCarrito.forEach(boton => {
    boton.addEventListener("click", function() {

        let producto = boton.closest(".producto");

        let nombre = producto.dataset.nombre;
        let precio = Number(producto.dataset.precio);

        let existente = carrito.find(item => item.nombre === nombre);

        if (existente) {
            existente.cantidad++;
        } else {
            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });
        }

        actualizarCarrito();
    });
});


function actualizarCarrito() {

    let lista = document.getElementById("lista-carrito");
    let contador = document.getElementById("contador-carrito");
    let totalElemento = document.getElementById("total-carrito");

    lista.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach((producto, index) => {

        total += producto.precio * producto.cantidad;
        cantidadTotal += producto.cantidad;

        lista.innerHTML += `
            <div class="item-carrito">

                <div>
                    <strong>${producto.nombre}</strong>
                    <br>
                    $${producto.precio.toLocaleString("es-AR")}
                    <br>
                    Cantidad: ${producto.cantidad}
                </div>

                <div>
                    <button onclick="restarProducto(${index})">−</button>
                    <button onclick="sumarProducto(${index})">+</button>
                    <button onclick="eliminarProducto(${index})">🗑️</button>
                </div>

            </div>
        `;
    });

    contador.textContent = cantidadTotal;
    totalElemento.textContent = total.toLocaleString("es-AR");
}


function sumarProducto(index) {
    carrito[index].cantidad++;
    actualizarCarrito();
}


function restarProducto(index) {

    carrito[index].cantidad--;

    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }

    actualizarCarrito();
}


function eliminarProducto(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}


function mostrarCarrito() {
    document.getElementById("carrito").style.display = "block";
    document.getElementById("fondo-carrito").style.display = "block";
}


document.getElementById("vaciar-carrito").addEventListener 
("click", function() { 
    carrito = []; actualizarCarrito(); }); 
document.getElementById("realizar-pedido").addEventListener("click", function() {

    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    let productosTexto = "";
    let total = 0;

    carrito.forEach(producto => {

        let subtotal = producto.precio * producto.cantidad;

        total += subtotal;

        productosTexto +=
            "• " + producto.nombre +
            " x" + producto.cantidad +
            " - $" + subtotal.toLocaleString("es-AR") +
            "\n";
    });

    let datosPedido = {
    access_key: "6309244e-ef4c-4817-b79d-3f8f94a8d79e",
    pedido: productosTexto,
    total: "$" + total.toLocaleString("es-AR"),
    _subject: "🛒 Nuevo pedido - Moto Lavalle"
};

    fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(datosPedido)
    })
    .then(response => response.json())
    .then(data => {

        alert("✅ ¡Pedido enviado correctamente!");

        carrito = [];
        actualizarCarrito();
        cerrarCarrito();

    })
    .catch(error => {

        console.error(error);
        alert("❌ No se pudo enviar el pedido.");

    });

});
 document.getElementById("fondo-carrito");

fondoCarrito.addEventListener("click", function() {
    document.getElementById("carrito").style.display = "none";
    fondoCarrito.style.display = "none";
}); 
function cerrarCarrito() {
    document.getElementById("carrito").style.display = "none";
    document.getElementById("fondo-carrito").style.display = "none";
} 
document.getElementById("cerrar-carrito").addEventListener("click", function() {
    document.getElementById("carrito").style.display = "none";
    document.getElementById("fondo-carrito").style.display = "none";
});