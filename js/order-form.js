document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("orderForm");
    const message = document.getElementById("formMessage");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const userData = {
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            date: document.getElementById("date").value,
            comment: document.getElementById("comment").value
        };

        console.log("Дані форми:", userData);

        message.textContent = "Замовлення успішно відправлено!";
        message.style.color = "green";

        form.reset();
    });

});