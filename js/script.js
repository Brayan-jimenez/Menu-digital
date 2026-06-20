

const menu = {

    /*  PLATOS FUERTES  */
    fuerte: [
        { id: 0,  nombre: 'Bandeja Paisa',     precio: 20000, img: 'assets/plato fuerte/pollo con arroz.jpg', emoji: '🫘' },
        { id: 1,  nombre: 'Bandeja Paisa',     precio: 25000, img: 'assets/plato fuerte/bandeja-paisa.jpg', emoji: '🫘' },
        { id: 2,  nombre: 'Lomo al Trapo',      precio: 28000, img: 'assets/plato fuerte/lomo.jpg',           emoji: '🥩' },
        { id: 3,  nombre: 'Carne en Salsa',     precio: 22000, img: 'assets/plato fuerte/carne-en-salsa.jpg', emoji: '🍲' },
        { id: 4,  nombre: 'Ensalada Fresca',    precio: 12000, img: 'assets/plato fuerte/ensalada.jpg',       emoji: '🥗' },
        { id: 5,  nombre: 'Pasta Carbonara',    precio: 20000, img: 'assets/plato fuerte/pasta.jpg',          emoji: '🍝' },
        { id: 6,  nombre: 'Ramen de Res',       precio: 18000, img: 'assets/plato fuerte/ramen.jpg',          emoji: '🍜' },
        { id: 7,  nombre: 'Tacos de Carne',     precio: 16000, img: 'assets/plato fuerte/tacos.jpg',          emoji: '🌮' },
        { id: 8,  nombre: 'Picada Mixta',       precio: 35000, img: 'assets/plato fuerte/picada.jpg',         emoji: '🍽' },
    ],

    /*  DESAYUNOS */
    desayuno: [
        { id: 10, nombre: 'Arepa de Chócolo',   precio: 8000,  img: 'assets/desayuno/arepa de chocolo.jpg',  emoji: '🌽' },
        { id: 11, nombre: 'Arepa de Queso',     precio: 9000,  img: 'assets/desayuno/arepa de queso.jpg',    emoji: '🧀' },
        { id: 12, nombre: 'Buñuelo',            precio: 7000,  img: 'assets/desayuno/buñuelo.jpg',           emoji: '🍩' },
        { id: 13, nombre: 'Calentado Típico',   precio: 14000, img: 'assets/desayuno/calentado.jpg',         emoji: '🍳' },
        { id: 14, nombre: 'Empanadas x3',       precio: 9000,  img: 'assets/desayuno/empanadas.jpg',         emoji: '🥟' },
        { id: 15, nombre: 'Huevos Revueltos',   precio: 10000, img: 'assets/desayuno/huevos.jpg',            emoji: '🍳' },
        { id: 16, nombre: 'Migote',             precio: 12000, img: 'assets/desayuno/migote.jpg',            emoji: '🥘' },
        { id: 17, nombre: 'Pancakes',           precio: 11000, img: 'assets/desayuno/pancakes.jpg',          emoji: '🥞' },
    ],

    /*  BEBIDAS  */
    bebidas: [
        { id: 20, nombre: 'Cerveza Águila',     precio: 5000,  img: 'assets/bebidas/cerveza.jpg',            emoji: '🍺' },
        { id: 21, nombre: 'Coca Cola',          precio: 3500,  img: 'assets/bebidas/cocacola.jpg',           emoji: '🥤' },
        { id: 22, nombre: 'Jugo de Guandul',    precio: 4000,  img: 'assets/bebidas/guandolo.jpg',           emoji: '🍹' },
        { id: 23, nombre: 'Jugo de Lulo',       precio: 4500,  img: 'assets/bebidas/jugo de lulo.jpg',       emoji: '🟠' },
        { id: 24, nombre: 'Jugo Frutos Rojos',  precio: 4500,  img: 'assets/bebidas/jugo frutos rojos.jpg',  emoji: '🍓' },
        { id: 25, nombre: 'Limonada de Coco',   precio: 5000,  img: 'assets/bebidas/limonada de coco.jpg', emoji: '🥥' },
        { id: 26, nombre: 'Masamorra',          precio: 3000,  img: 'assets/bebidas/masamorra.jpg',          emoji: '🥛' },
        { id: 27, nombre: 'Pony Malta',         precio: 3500,  img: 'assets/bebidas/ponymalta.jpg',          emoji: '🍶' },
        { id: 28, nombre: 'Tinto',              precio: 2000,  img: 'assets/bebidas/tinto.jpg',              emoji: '☕' },
        { id: 29, nombre: 'Quatro',             precio: 3500,  img: 'assets/bebidas/quatro.jpg',             emoji: '🧃' },
    ]
};


function generarGrid(categoria) {
    const contenedor = document.getElementById('grid-' + categoria);
    if (!contenedor) return;

    contenedor.innerHTML = menu[categoria].map(plato => `
        <div class="food-card">
            <div class="food-card-img-wrap">
                <img
                    src="${plato.img}"
                    alt="${plato.nombre}"
                    class="food-card-img"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
                <div class="food-card-emoji" style="display:none; align-items:center; justify-content:center; width:100%; height:100%;">
                    ${plato.emoji}
                </div>
            </div>
            <div class="food-card-body">
                <p class="food-card-name">${plato.nombre}</p>
                <p class="food-card-price">$${plato.precio.toLocaleString('es-CO')}</p>
                <button
                    class="btn-card-add"
                    onclick="agregarAlPedido(${plato.id}, '${plato.nombre}', ${plato.precio})">
                    + Agregar
                </button>
            </div>
        </div>
    `).join('');
}

/* Generar las 3 categorías al cargar la página */
generarGrid('fuerte');
generarGrid('desayuno');
generarGrid('bebidas');



function cambiarTab(tabId) {
    /* Ocultar todas las secciones */
    document.querySelectorAll('.tab-section').forEach(sec => {
        sec.classList.remove('active-tab');
    });

    /* Mostrar la sección seleccionada */
    const seccionActiva = document.getElementById('tab-' + tabId);
    if (seccionActiva) seccionActiva.classList.add('active-tab');

    /* Actualizar botón activo */
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
}

/* 4. CARRITO / PEDIDO ACUMULADO */

let pedido = []; // Array que guarda los items del pedido

/**
 * Agrega un plato al pedido.
 * Si ya existe, suma una unidad más.
 */
function agregarAlPedido(id, nombre, precio) {
    const existente = pedido.find(item => item.id === id);

    if (existente) {
        existente.cantidad += 1;
    } else {
        pedido.push({ id, nombre, precio, cantidad: 1 });
    }

    actualizarPanelPedido();
    mostrarToast('✓ ' + nombre + ' agregado');
}

/**
 * Elimina un plato completamente del pedido
 */
function quitarDelPedido(id) {
    pedido = pedido.filter(item => item.id !== id);
    actualizarPanelPedido();
}

/* Actualiza toda la interfaz del panel de pedido*/
function actualizarPanelPedido() {
    const lista       = document.getElementById('lista-pedido');
    const empty       = document.getElementById('order-empty');
    const totalRow    = document.getElementById('order-total-row');
    const totalMonto  = document.getElementById('total-precio');
    const countBadge  = document.getElementById('order-count');
    const btnEnviar   = document.getElementById('btn-enviar');

    const totalUnidades = pedido.reduce((sum, item) => sum + item.cantidad, 0);

    const totalPesos = pedido.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

    countBadge.textContent = totalUnidades;

    if (pedido.length === 0) {
        
        lista.innerHTML     = '';
        empty.style.display = 'block';
        totalRow.style.display = 'none';
        btnEnviar.disabled  = true;
    } else {
       
        empty.style.display    = 'none';
        totalRow.style.display = 'flex';
        btnEnviar.disabled     = false;

        lista.innerHTML = pedido.map(item => {
            const subtotal = item.precio * item.cantidad;
            return `
                <li class="order-item">
                    <span class="order-item-qty">${item.cantidad}x</span>
                    <span class="order-item-name">${item.nombre}</span>
                    <span class="order-item-price">$${subtotal.toLocaleString('es-CO')}</span>
                    <button class="btn-item-remove" onclick="quitarDelPedido(${item.id})" title="Quitar">✕</button>
                </li>
            `;
        }).join('');

        
        totalMonto.textContent = '$' + totalPesos.toLocaleString('es-CO');
    }
}

/*  5. ENVIAR PEDIDO AL MESERO  */

function enviarACaja() {
    if (pedido.length === 0) {
        mostrarToast('⚠️ El pedido está vacío');
        return;
    }

    /* Calcular total */
    const totalPesos = pedido.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

    const resumen = pedido.map(item =>
        `• ${item.cantidad}x ${item.nombre} — $${(item.precio * item.cantidad).toLocaleString('es-CO')}`
    ).join('\n');

    /* Datos que en producción iran al  backend/API */
    const ordenFinal = {
        fechaHora:   new Date().toISOString(),
        mesa:        obtenerNumeroMesa(), // Lee la URL: ?mesa=5
        items:       pedido.map(i => ({
                         id:       i.id,
                         nombre:   i.nombre,
                         precio:   i.precio,
                         cantidad: i.cantidad,
                         subtotal: i.precio * i.cantidad
                     })),
        totalCobrar: totalPesos
    };

    console.log('📋 PEDIDO ENVIADO A CAJA:', ordenFinal);

    /* Mostrar modal de confirmación */
    document.getElementById('modal-desc').textContent =
        `Tu pedido ha sido enviado al mesero. En breve llevaremos tus platos a la mesa.`;
    document.getElementById('modal-total').textContent =
        `Total: $${totalPesos.toLocaleString('es-CO')}`;
    document.getElementById('modal-overlay').style.display = 'flex';

    /* Limpiar el pedido */
    pedido = [];
    actualizarPanelPedido();
}

function cerrarModal() {
    document.getElementById('modal-overlay').style.display = 'none';
}

/* 6. UTILIDADES */


function mostrarToast(mensaje) {
    const toast = document.getElementById('toast');
    toast.textContent = mensaje;
    toast.classList.add('visible');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => toast.classList.remove('visible'), 2500);
}

/* Lee el número de mesa desde la URL: index.html?mesa=3 */
function obtenerNumeroMesa() {
    const params = new URLSearchParams(window.location.search);
    return params.get('mesa') || 'Sin asignar';
}

/* Cerrar modal al hacer clic fuera de él */
document.getElementById('modal-overlay').addEventListener('click', function (e) {
    if (e.target === this) cerrarModal();
});
