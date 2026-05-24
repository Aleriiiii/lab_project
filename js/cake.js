const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const cake = cakes.find(c => c.id === id);

const container = document.getElementById("cakeDetails");

if (!cake) {
    container.innerHTML = "<h2>Торт не знайдено</h2>";
} else {
    container.innerHTML = `
        <div class="cake-card">
            <img src="${cake.image}" alt="${cake.title}">

            <div class="cake-info">
                <h2>${cake.title}</h2>
                <p>${cake.description}</p>
                <p><b>Вага:</b> ${cake.weight}</p>
                <p><b>Ціна:</b> ${cake.price} грн</p>

                <button class="btn" onclick="addToCart(${cake.id})">
                    Додати в корзину
                </button>
            </div>
        </div>
    `;
}

// 🔥 ГОЛОВНЕ: глобальна функція
function addToCart(id) {

    const cake = cakes.find(c => c.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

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

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Додано в корзину");
}