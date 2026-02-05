const SHIPPING_FEE = 150; // Updated to 150
const STORAGE_PRICES = 'araam_prices';
const STORAGE_ORDERS = 'araam_orders';

const productData = {
    1: { name: "Heritage Hoodie", price: 4500, img: "p1.jpg" },
    2: { name: "Orbit Hoodie", price: 4500, img: "p2.jpg" },
    3: { name: "Street Trousers", price: 3800, img: "p3.jpg" },
    4: { name: "Heritage Trousers", price: 3800, img: "p4.jpg" },
    5: { name: "Biker Tee", price: 2800, img: "p5.jpg" },
    6: { name: "Floral Tee", price: 2800, img: "p6.jpg" },
    7: { name: "Bro On Hai Tee", price: 2800, img: "p7.jpg" },
    8: { name: "Kash Lo Tee", price: 2800, img: "p8.jpg" },
    10: { name: "Orbit Trousers", price: 3800, img: "p10.jpg" },
    11: { name: "Hamara Pakistan Tee", price: 2800, img: "p11.jpg" }
};

let prices = JSON.parse(localStorage.getItem(STORAGE_PRICES)) || {};
if (Object.keys(prices).length === 0) {
    Object.keys(productData).forEach(id => prices[id] = productData[id].price);
}

let orderHistory = JSON.parse(localStorage.getItem(STORAGE_ORDERS)) || [];
let cart = [];

function checkLogin() {
    const pass = document.getElementById('pass-input').value;
    if(pass === "admin999") document.getElementById('admin-btn').style.display = "block";
    document.getElementById('login-page').style.display = "none";
    document.getElementById('main-site').style.display = "block";
    initProducts();
}

function initProducts() {
    const grid = document.getElementById('product-list');
    const adminList = document.getElementById('admin-price-list');
    grid.innerHTML = ''; adminList.innerHTML = '';
    
    Object.keys(productData).forEach(id => {
        const item = productData[id];
        grid.innerHTML += `
            <div class="product-card">
                <img src="${item.img}" onerror="this.src='https://via.placeholder.com/300'">
                <h3>${item.name}</h3>
                <p class="price-text">Rs. ${prices[id]}</p>
                <select id="size-${id}">
                    <option value="S">S</option><option value="M">M</option>
                    <option value="L">L</option><option value="XL">XL</option>
                </select>
                <button class="atc-btn" onclick="addToCart(${id})">ADD TO CART</button>
                <button class="buy-now-btn" onclick="buyNow(${id})">CHECKOUT NOW</button>
            </div>`;
        adminList.innerHTML += `<div style="display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #eee;">
            <span>${item.name}</span>
            <input type="number" value="${prices[id]}" onchange="updatePrice(${id}, this.value)" style="width:80px;">
        </div>`;
    });
}

function updatePrice(id, val) { 
    prices[id] = parseInt(val); 
    localStorage.setItem(STORAGE_PRICES, JSON.stringify(prices)); 
    initProducts(); 
}

function addToCart(id) {
    const size = document.getElementById(`size-${id}`).value;
    cart.push({ name: productData[id].name, price: prices[id], size });
    updateCart(); toggleCart();
}

function buyNow(id) {
    const size = document.getElementById(`size-${id}`).value;
    cart.push({ name: productData[id].name, price: prices[id], size });
    updateCart(); showCheckoutForm();
}

function updateCart() {
    const itemsDiv = document.getElementById('cart-items');
    itemsDiv.innerHTML = ''; let sub = 0;
    cart.forEach(item => { 
        sub += item.price; 
        itemsDiv.innerHTML += `<div style="padding:10px 0; border-bottom:1px solid #eee;">${item.name} (${item.size}) - Rs. ${item.price}</div>`; 
    });
    let total = cart.length > 0 ? sub + SHIPPING_FEE : 0;
    document.getElementById('cart-math').innerText = `Subtotal: Rs. ${sub} | Shipping: Rs. ${SHIPPING_FEE}`;
    document.getElementById('cart-total').innerText = total;
    document.getElementById('cart-count').innerText = cart.length;
}

function toggleCart() { document.getElementById('cart-sidebar').classList.toggle('active'); }
function closeModal() { document.getElementById('checkout-modal').style.display = 'none'; }
function showCheckoutForm() { 
    if(!cart.length) return alert("Cart khali hai!"); 
    document.getElementById('checkout-modal').style.display = 'flex'; 
    document.getElementById('order-details-input').value = cart.map(i => `${i.name}(${i.size})`).join(", "); 
}

document.getElementById('order-form').addEventListener('submit', function(e) {
    const name = this.name.value;
    orderHistory.push({ name, details: document.getElementById('order-details-input').value, date: new Date().toLocaleString() });
    localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orderHistory));
});

function showAdminPanel() { document.getElementById('admin-panel').style.display = 'flex'; renderOrders(); }
function closeAdmin() { document.getElementById('admin-panel').style.display = 'none'; }
function renderOrders() { 
    document.getElementById('orders-body').innerHTML = orderHistory.map(o => `<tr><td style="padding:10px; border:1px solid #ddd;">${o.name}</td><td style="padding:10px; border:1px solid #ddd;">${o.details}</td></tr>`).join(''); 
}
function togglePaymentInfo() { document.getElementById('online-details').style.display = document.getElementById('pay-method').value === 'COD' ? 'none' : 'block'; }
function copyAccount() { navigator.clipboard.writeText('03451234567'); alert('Copied!'); }