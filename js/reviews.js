document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("reviewForm");
    const msg = document.getElementById("formMessage");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const comment = document.getElementById("comment").value;

        if (!name || !comment) {
            msg.innerText = "Заповніть всі поля!";
            msg.style.color = "red";
            return;
        }

        try {

            // 📧 EMAILJS
            await emailjs.send("service_r1zur2a", "template_pgv2i6p", {
                name,
                comment
            });

            // 💾 SAVE TO JSON
            await fetch("../admin/save_review.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    comment,
                    date: new Date().toISOString()
                })
            });

            msg.innerText = "Відгук відправлено!";
            msg.style.color = "green";

            form.reset();

        } catch (err) {
            console.error(err);

            msg.innerText = "Помилка відправки!";
            msg.style.color = "red";
        }
    });

});