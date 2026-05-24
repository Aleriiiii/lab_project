document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("checkoutForm");
    const msg = document.getElementById("checkoutMessage");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const comment = document.getElementById("comment").value;

        if (cart.length === 0) {
            msg.innerText = "Корзина порожня!";
            msg.style.color = "red";
            return;
        }

        // 📦 список товарів
        const itemsText = cart
            .map(item => `${item.title} x${item.qty} (${item.price} грн)`)
            .join(", ");

        // 💰 сума
        const total = cart.reduce(
            (sum, item) => sum + item.price * item.qty,
            0
        );

        try {

            // 📧 1. EmailJS
            await emailjs.send("service_r1zur2a", "template_zou40wf", {
                name: name,
                phone: phone,
                comment: comment,
                items: itemsText,
                total: total + " грн"
            });

            // 💾 2. Save в JSON (PHP)
            await fetch("../admin/save_order.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    phone,
                    comment,
                    items: itemsText,
                    total: total + " грн"
                })
            });

            // ✔ успіх
            msg.innerText = "Замовлення успішно відправлено!";
            msg.style.color = "green";

            localStorage.removeItem("cart");

            setTimeout(() => {
                window.location.href = "../index.html";
            }, 2000);

        } catch (err) {
            console.error(err);

            msg.innerText = "Помилка відправки!";
            msg.style.color = "red";
        }
    });

});