const container = document.getElementById("cartItems");
const total = document.getElementById("totalPrice");
const checkoutBtn = document.querySelector(".btn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {

    container.innerHTML = "";

    let sum = 0;

    if (cart.length === 0) {
        container.innerHTML = "<h3>Корзина порожня</h3>";
        total.innerText = "";

        if (checkoutBtn) {
            checkoutBtn.style.display = "none";
        }

        return;
    }

    if (checkoutBtn) {
        checkoutBtn.style.display = "inline-block";
    }

    cart.forEach((item, index) => {

        sum += item.price * item.qty;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <div>
                <h3>${item.title}</h3>
                <p>${item.price} грн × ${item.qty}</p>

                <div>
                    <button onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>
            </div>

            <button onclick="removeItem(${index})">X</button>
        `;

        container.appendChild(div);
    });

    total.innerText = "Сума: " + sum + " грн";
}

function removeItem(index) {
    cart.splice(index, 1);
    save();
}

function changeQty(index, delta) {

    let item = cart[index];

    item.qty += delta;

    if (item.qty < 1) item.qty = 1;
    if (item.qty > 99) item.qty = 99;

    save();
}

function save() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

renderCart();

function addToCart(id) {

    const cake = cakes.find(c => c.id === id);

    if (!cake) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
        if (existing.qty > 99) existing.qty = 99;
    } else {
        cart.push({
            id: cake.id,
            title: cake.title,
            price: cake.price,
            qty: 1
        });
    }

    save();

    alert("Додано в корзину");
}