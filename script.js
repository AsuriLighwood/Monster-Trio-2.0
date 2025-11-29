// Carrito real
let carrito = [];

// Abre el popup de tacos personalizados con selección de rellenos
function abrirTacoPersonalizado(cantidad, precioTotal) {
    document.getElementById('taco-titulo').textContent = cantidad === 1 ? 'Taco por unidad' : (cantidad + ' Tacos');
    document.getElementById('taco-desc').textContent = cantidad === 1
        ? 'Un taco con el relleno que elijas.'
        : (cantidad + ' tacos, puedes combinar los rellenos a tu gusto.');
    document.getElementById('taco-precio').textContent = precioTotal + ' Bs';
    document.getElementById('taco-instrucciones').value = '';
    document.getElementById('taco-form').dataset.cantidad = cantidad;
    document.getElementById('taco-form').dataset.precio = precioTotal;

    // Rellenos disponibles
    const rellenos = [
        'Pollo',
        'Pez del cielo',
        'Cerdo',
        'Birria de res',
        'Pastor'
    ];

    // Construir inputs para elegir cantidad de cada relleno
    let html = '';
    for (let relleno of rellenos) {
        html += `
            <div style="margin-bottom:8px;">
                <label style="width:110px;display:inline-block;">${relleno}:</label>
                <button type="button" class="qty-btn" onclick="cambiarRellenoCantidad('${relleno}', -1)">-</button>
                <input type="number" class="relleno-cantidad" id="relleno-${relleno}" data-relleno="${relleno}" value="0" min="0" max="${cantidad}" style="width:36px;text-align:center;" readonly>
                <button type="button" class="qty-btn" onclick="cambiarRellenoCantidad('${relleno}', 1)">+</button>
            </div>
        `;
    }
    document.getElementById('taco-rellenos').innerHTML = html;

    // Por defecto, asigna todos los tacos al primer relleno
    document.getElementById('relleno-' + rellenos[0]).value = cantidad;

        showPopup('popup-tacos');
}

// Cambia la cantidad de un relleno en el popup de tacos
function cambiarRellenoCantidad(relleno, delta) {
    const form = document.getElementById('taco-form');
    const cantidadTotal = parseInt(form.dataset.cantidad);
    const inputs = document.querySelectorAll('.relleno-cantidad');
    let suma = 0;
    inputs.forEach(input => suma += parseInt(input.value));
    const input = document.getElementById('relleno-' + relleno);
    let val = parseInt(input.value) + delta;
    if (val < 0) val = 0;
    if (suma + delta > cantidadTotal) return; // No exceder el total de tacos
    input.value = val;
}

// Agrega los tacos personalizados al carrito
function agregarTacosAlCarrito() {
    const nombre = document.getElementById('taco-titulo').textContent;
    const precio = parseFloat(document.getElementById('taco-form').dataset.precio);
    const cantidad = parseInt(document.getElementById('taco-form').dataset.cantidad);
    const instrucciones = document.getElementById('taco-instrucciones').value;
    const rellenos = [];
    let suma = 0;
    document.querySelectorAll('.relleno-cantidad').forEach(input => {
        const val = parseInt(input.value);
        if (val > 0) {
            rellenos.push(`${input.dataset.relleno}: ${val}`);
            suma += val;
        }
    });
    if (suma !== cantidad) {
        alert('Debes asignar el total de tacos entre los rellenos.');
        return;
    }
    carrito.push({
        nombre: nombre + ' (' + rellenos.join(', ') + ')',
        precio: precio / cantidad,
        cantidad,
        instrucciones
    });
    document.getElementById('cart-count').textContent = carrito.reduce((a, b) => a + b.cantidad, 0);
    closePopup('popup-tacos');
}

function abrirCarrito() {
    mostrarCarrito();
        showPopup('popup-carrito');
}

function mostrarCarrito() {
    const lista = document.getElementById('carrito-lista');
    lista.innerHTML = '';
    let total = 0;
    if (carrito.length === 0) {
        lista.innerHTML = '<p>Tu carrito está vacío.</p>';
    } else {
        carrito.forEach((item, idx) => {
            total += item.precio * item.cantidad;
            // Determinar la imagen según el nombre del producto
            let img = '';
            if (item.nombre.includes('Flautas')) img = 'flautas.jpg';
            else if (item.nombre.includes('Paella')) img = 'paella.jpg';
            else if (item.nombre.includes('Nachos')) img = 'nachos.jpg';
            else if (item.nombre.includes('Burrito')) img = 'burrito.jpg';
            else if (item.nombre.includes('Frijoles')) img = 'frijoles.jpg';
            else if (item.nombre.includes('Chilauiles') || item.nombre.includes('Chilaquiles')) img = 'chilaquiles.jpg';
            else if (item.nombre.includes('Quesadillas')) img = 'quesadillas.jpg';
            else if (item.nombre.includes('Quesabirria')) img = 'quesabirria.jpg';
            else if (item.nombre.includes('Gordita')) img = 'gordita.jpg';
            else if (item.nombre.includes('Taco')) img = 'taco.jpg';
            else if (item.nombre.includes('Zoromole')) img = 'guacamole.jpg';
            else if (item.nombre.includes('Pico de gallo')) img = 'pico de gallo.jpg';
            else if (item.nombre.includes('Tortillas Luffy')) img = 'tortillas.jpg';
            else if (item.nombre.includes('Horchata')) img = 'horchata.jpg';
            else if (item.nombre.includes('Jamaica')) img = 'jamaica.jpg';
            else if (item.nombre.includes('Frank Cola')) img = 'coca cola.jpg';
            else if (item.nombre.includes('Fanta Nami')) img = 'fanta.jpg';
            else img = 'arroz con leche.jpg'; // fallback

            lista.innerHTML += `
                <div class="carrito-item-box">
                    <img src="${img}" alt="${item.nombre}" class="carrito-item-img" loading="lazy" decoding="async">
                    <div class="carrito-item-content">
                        <strong>${item.nombre}</strong><br>
                        <span style="font-size:0.95em;">${item.precio} Bs x ${item.cantidad} = <b>${item.precio * item.cantidad} Bs</b></span>
                        <br>
                        <textarea class="carrito-item-aclaracion" onchange="editarAclaracionCarrito(${idx}, this.value)" rows="1" placeholder="Aclaración...">${item.instrucciones ? item.instrucciones : ''}</textarea>
                    </div>
                    <div class="carrito-item-cantidad">
                        <button class="qty-btn" onclick="editarCantidadCarrito(${idx},-1)">-</button>
                        <span style="font-weight:bold;">${item.cantidad}</span>
                        <button class="qty-btn" onclick="editarCantidadCarrito(${idx},1)">+</button>
                        <button class="eliminar-btn" onclick="eliminarDelCarrito(${idx})">Eliminar</button>
                    </div>
                </div>
            `;
        });
    }
    document.getElementById('carrito-total').textContent = 'Total: ' + total + ' Bs';
}

// Permite editar la cantidad de un producto en el carrito
function editarCantidadCarrito(idx, delta) {
    if (carrito[idx]) {
        carrito[idx].cantidad += delta;
        if (carrito[idx].cantidad < 1) carrito[idx].cantidad = 1;
        document.getElementById('cart-count').textContent = carrito.reduce((a, b) => a + b.cantidad, 0);
        mostrarCarrito();
    }
}

// Permite eliminar un producto del carrito
function eliminarDelCarrito(idx) {
    carrito.splice(idx, 1);
    document.getElementById('cart-count').textContent = carrito.reduce((a, b) => a + b.cantidad, 0);
    mostrarCarrito();
}

// Permite editar la aclaración/instrucción de un producto en el carrito
function editarAclaracionCarrito(idx, texto) {
    if (carrito[idx]) {
        carrito[idx].instrucciones = texto;
    }
}

function agregarAlCarrito() {
    const nombre = document.getElementById('detalle-nombre').textContent;
    const precio = parseFloat(document.getElementById('detalle-precio-unitario').textContent);
    const cantidad = parseInt(document.getElementById('detalle-cantidad').value);
    const instrucciones = document.getElementById('detalle-instrucciones').value;
    carrito.push({ nombre, precio, cantidad, instrucciones });
    document.getElementById('cart-count').textContent = carrito.reduce((a, b) => a + b.cantidad, 0);
    closePopup('popup-detalle');
}

// basic closePopup helper was replaced later by a stronger accessible implementation

function iniciarSesionGoogle() {
    alert('Funcionalidad de inicio de sesión con Google simulada.\n(Para integración real, se requiere backend y configuración OAuth)');
}

// Ventana para pedir el número de teléfono antes de finalizar
function finalizarPedido() {
    closePopup('popup-carrito');
    mostrarPopupTelefono();
}

function mostrarPopupTelefono() {
    let popup = document.getElementById('popup-telefono');
    if (!popup) {
        popup = document.createElement('div');
        popup.id = 'popup-telefono';
        popup.className = 'popup';
        // ensure dynamically created popup follows accessibility patterns
        popup.setAttribute('role', 'dialog');
        popup.setAttribute('aria-modal', 'true');
        popup.setAttribute('aria-hidden', 'true');
        // ensure dynamically created popup follows accessibility patterns
        popup.setAttribute('role', 'dialog');
        popup.setAttribute('aria-modal', 'true');
        popup.setAttribute('aria-hidden', 'true');
        popup.innerHTML = `
            <div class="popup-content">
                <button class="close-btn" onclick="closePopup('popup-telefono')">×</button>
                <h3>Casi terminamos</h3>
                <p>Ingresa tu número para poder contactarte para el envío:</p>
                <input type="tel" id="telefono-cliente" placeholder="Ej: 71234567" style="padding:8px;width:80%;border-radius:6px;border:1px solid #ffe066;margin-bottom:12px;">
                <br>
                <button class="hai-btn" onclick="confirmarPedido()">Confirmar pedido</button>
            </div>
        `;
        document.body.appendChild(popup);
    }
        showPopup('popup-telefono');
}

function confirmarPedido() {
    const tel = document.getElementById('telefono-cliente').value.trim();
    if (!/^\d{7,15}$/.test(tel)) {
        alert('Por favor ingresa un número válido.');
        return;
    }
    closePopup('popup-telefono');
    mostrarPopupAgradecimiento();
    carrito = [];
    document.getElementById('cart-count').textContent = '0';
}

function mostrarPopupAgradecimiento() {
    let popup = document.getElementById('popup-gracias');
    if (!popup) {
        popup = document.createElement('div');
        popup.id = 'popup-gracias';
        popup.className = 'popup';
        popup.innerHTML = `
            <div class="popup-content gracias-box">
                <h2>¡Gracias por pedir en Tacos Baratie!</h2>
                <p>La moto pronto se contactará contigo 🚴‍♂️🌮</p>
                <button class="hai-btn" onclick="closePopup('popup-gracias')">Cerrar</button>
            </div>
        `;
        document.body.appendChild(popup);
    }
        showPopup('popup-gracias');
}
// Open a popup in an accessible way and prevent background scroll
function showPopup(id) {
    const popup = document.getElementById(id);
    if (!popup) return;
    popup.style.display = 'flex';
    popup.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    // move focus into popup
    const firstFocusable = popup.querySelector('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])');
    if (firstFocusable) firstFocusable.focus();
}

function closePopup(id) {
    const popup = document.getElementById(id);
    if (!popup) return;
    popup.style.display = 'none';
    popup.setAttribute('aria-hidden', 'true');
    // if no other popup is open, restore scrolling
    const anyOpen = Array.from(document.querySelectorAll('.popup')).some(p => p.style.display === 'flex' && p.getAttribute('aria-hidden') === 'false');
    if (!anyOpen) document.body.classList.remove('no-scroll');
}

// Close the topmost popup when Esc is pressed
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        // find currently visible popup(s)
        const openPop = Array.from(document.querySelectorAll('.popup')).find(p => p.style.display === 'flex' && p.getAttribute('aria-hidden') === 'false');
        if (openPop) closePopup(openPop.id);
    }
});

// Botones + y - para cantidad en popup de detalle
function cambiarCantidad(delta) {
    const input = document.getElementById('detalle-cantidad');
    let val = parseInt(input.value) + delta;
    if (val < 1) val = 1;
    input.value = val;
    actualizarPrecioTotal();
}

function actualizarPrecioTotal() {
    const precio = parseFloat(document.getElementById('detalle-precio-unitario').textContent);
    const cantidad = parseInt(document.getElementById('detalle-cantidad').value);
    document.getElementById('detalle-precio-total').textContent = (precio * cantidad) + ' Bs';
}

// Lógica para abrir popup de detalle (debes tener esta función)
function abrirDetalleProducto(nombre, precio, desc) {
    document.getElementById('detalle-nombre').textContent = nombre;
    document.getElementById('detalle-desc').textContent = desc;
    document.getElementById('detalle-precio-unitario').textContent = precio;
    document.getElementById('detalle-cantidad').value = 1;
    document.getElementById('detalle-instrucciones').value = '';
    actualizarPrecioTotal();
    showPopup('popup-detalle');
}
