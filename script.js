// Base de Datos de Versiones
const versions = {
    city: {
        title: "Family Cargo Urban",
        desc: "Diseño ágil y ligero. Configuración ideal para tráfico urbano y cargas ligeras.",
        image: "assets/1000005482.webp",
        weight: "28 kg",
        range: "40 km",
        load: "120 kg",
        price: 2499
    },
    family: {
        title: "Family Cargo Pro",
        desc: "Equipada con caja frontal para 2 niños, cinturones de seguridad y doble suspensión.",
        image: "assets/1000005609.webp",
        weight: "32 kg",
        range: "60 km",
        load: "150 kg",
        price: 2999
    },
    heavy: {
        title: "Family Cargo Max",
        desc: "Motor de alto torque, batería ampliada y capacidad para llevar pasajero adulto + carga.",
        image: "assets/1000005481.webp",
        weight: "35 kg",
        range: "80 km",
        load: "180 kg",
        price: 3499
    }
};

// Cambiar de Versión
function switchVersion(type) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const v = versions[type];
    document.getElementById('version-title').innerText = v.title;
    document.getElementById('version-desc').innerText = v.desc;
    document.getElementById('version-image').src = v.image;
    document.getElementById('version-weight').innerText = v.weight;
    document.getElementById('version-range').innerText = v.range;
    document.getElementById('version-load').innerText = v.load;
    document.getElementById('version-price').innerText = `$${v.price} USD`;
}

// Carrito de Compras
let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
    toggleCart(true); // Abre el carrito
}

function toggleCart(forceOpen = false) {
    const drawer = document.getElementById('cart-drawer');
    if (forceOpen) {
        drawer.classList.add('open');
    } else {
        drawer.classList.toggle('open');
    }
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const itemsContainer = document.getElementById('cart-items');
    itemsContainer.innerHTML = '';
    
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        itemsContainer.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <strong>$${item.price}</strong>
            </div>
        `;
    });

    document.getElementById('cart-total').innerText = total;
}

// Integración de pago fácil sin servidor (Stripe Payment Link o WhatsApp)
function checkoutStripe() {
    if (cart.length === 0) {
        alert("El carrito está vacío");
        return;
    }
    // Puedes enlazarlo a tu Stripe Payment Link o enviar el pedido por WhatsApp
    const message = encodeURIComponent(`Hola, quiero completar mi pedido de:\n` + cart.map(i => `- ${i.name} ($${i.price})`).join('\n'));
    window.open(`https://wa.me/TU_NUMERO_AQUI?text=${message}`, '_blank');
}
