const form = document.getElementById("pedido-form");
const nombreInput = document.getElementById("nombre");
const productoInput = document.getElementById("producto");
const cantidadInput = document.getElementById("cantidad");
const precioInput = document.getElementById("precio");
const resultado = document.getElementById("resultado");
const mensajeError = document.getElementById("mensaje-error");

function validarPedido(nombre, producto, cantidad, precio) {
    if (nombre === "" || producto === "") {
        throw new Error("El nombre del cliente y el producto son obligatorios.");
    }

    if (!Number.isFinite(cantidad) || !Number.isFinite(precio)) {
        throw new Error("La cantidad y el precio deben ser números válidos.");
    }

    if (!Number.isInteger(cantidad)) {
        throw new Error("La cantidad debe ser un número entero.");
    }

    if (cantidad <= 0) {
        throw new Error("La cantidad debe ser mayor que cero.");
    }

    if (precio <= 0) {
        throw new Error("El precio unitario debe ser mayor que cero.");
    }
}

function escaparHTML(texto) {
    const elementoTemporal = document.createElement("span");
    elementoTemporal.textContent = texto;
    return elementoTemporal.innerHTML;
}

function registrarPedido() {
    try {
        const nombre = nombreInput.value.trim();
        const producto = productoInput.value.trim();
        const cantidad = Number(cantidadInput.value);
        const precio = Number(precioInput.value);

        validarPedido(nombre, producto, cantidad, precio);

        const subtotal = cantidad * precio;
        const igv = subtotal * 0.18;
        const totalAntesDelDescuento = subtotal + igv;

        let descuento = 0;
        if (totalAntesDelDescuento > 200) {
            descuento = totalAntesDelDescuento * 0.10;
        }

        const total = totalAntesDelDescuento - descuento;
        const pedido = {
            nombre,
            producto,
            cantidad,
            precioUnitario: Number(precio.toFixed(2)),
            subtotal: Number(subtotal.toFixed(2)),
            igv: Number(igv.toFixed(2)),
            totalAntesDelDescuento: Number(totalAntesDelDescuento.toFixed(2)),
            descuento: Number(descuento.toFixed(2)),
            total: Number(total.toFixed(2))
        };

        mensajeError.textContent = "";
        resultado.innerHTML =
            "<h2>Pedido registrado</h2>" +
            "<p><strong>Cliente:</strong> " + escaparHTML(pedido.nombre) + "</p>" +
            "<p><strong>Producto:</strong> " + escaparHTML(pedido.producto) + "</p>" +
            "<p><strong>Cantidad:</strong> " + pedido.cantidad + "</p>" +
            "<p><strong>Precio unitario:</strong> S/ " + pedido.precioUnitario.toFixed(2) + "</p>" +
            "<p><strong>Subtotal:</strong> S/ " + pedido.subtotal.toFixed(2) + "</p>" +
            "<p><strong>IGV (18%):</strong> S/ " + pedido.igv.toFixed(2) + "</p>" +
            "<p><strong>Total antes del descuento:</strong> S/ " + pedido.totalAntesDelDescuento.toFixed(2) + "</p>" +
            "<p><strong>Descuento (10%):</strong> S/ " + pedido.descuento.toFixed(2) + "</p>" +
            "<p><strong>Total a pagar:</strong> S/ " + pedido.total.toFixed(2) + "</p>";

        console.log(JSON.stringify(pedido, null, 2));
    } catch (error) {
        mensajeError.textContent = error instanceof Error
            ? error.message
            : "Ocurrió un error inesperado.";
        resultado.innerHTML = "";
        console.error("Error al registrar el pedido:", error);
    }
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    registrarPedido();
});
