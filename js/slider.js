const track = document.getElementById("sliderTrack");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

function renderSlider() {

    if (!track || typeof cakes === "undefined") {
        console.error("Slider error: track or cakes missing");
        return;
    }

    track.innerHTML = "";

    cakes.forEach(cake => {
        const div = document.createElement("div");
        div.classList.add("slider-card");

        div.innerHTML = `
            <img src="${cake.image}" alt="${cake.title}">
            <h3>${cake.title}</h3>
            <a class="btn" href="pages/cake.html?id=${cake.id}">
                Детальніше
            </a>
        `;

        track.appendChild(div);
    });
}

function updateSlider() {
    const cardWidth = 300;
    track.style.transform = `translateX(${-index * cardWidth}px)`;
}

nextBtn?.addEventListener("click", () => {
    const max = cakes.length - 3;
    index = (index + 1) > max ? 0 : index + 1;
    updateSlider();
});

prevBtn?.addEventListener("click", () => {
    const max = cakes.length - 3;
    index = (index - 1) < 0 ? max : index - 1;
    updateSlider();
});

setInterval(() => {
    const max = cakes.length - 3;
    index = (index + 1) > max ? 0 : index + 1;
    updateSlider();
}, 5000);

renderSlider();
updateSlider();