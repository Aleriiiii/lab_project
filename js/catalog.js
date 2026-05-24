const grid = document.getElementById("catalogGrid");

function renderCatalog() {
    grid.innerHTML = "";

    cakes.forEach(cake => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${cake.image}" alt="${cake.title}">
            <h3>${cake.title}</h3>
            <p>Вага: ${cake.weight}</p>
            <p>Ціна: ${cake.price} грн</p>
            <a href="cake.html?id=${cake.id}" class="btn">Детальніше</a>
        `;

        grid.appendChild(card);
    });
}

renderCatalog();