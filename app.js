const cars = [
  {
    brand: "Porsche",
    model: "911 Carrera",
    year: "2025",
    energy: "Essence",
    power: "394 ch",
    acceleration: "4.1 s",
    consumption: "10.7 L",
    price: "128 000 €",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=85",
    description: "Une icône intemporelle qui associe sportivité et plaisir de conduite au quotidien.",
  },
  {
    brand: "Mercedes-Benz",
    model: "Classe C",
    year: "2025",
    energy: "Hybride",
    power: "230 ch",
    acceleration: "6.0 s",
    consumption: "0.7 L",
    price: "56 400 €",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85",
    description: "Le raffinement allemand rencontre une technologie hybride efficace et intuitive.",
  },
  {
    brand: "Tesla",
    model: "Model 3",
    year: "2025",
    energy: "Électrique",
    power: "340 ch",
    acceleration: "5.8 s",
    consumption: "513 km",
    price: "41 990 €",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=85",
    description: "Une berline électrique sobre, rapide et conçue pour les longs trajets.",
  },
  {
    brand: "Audi",
    model: "e-tron GT",
    year: "2025",
    energy: "Électrique",
    power: "679 ch",
    acceleration: "3.3 s",
    consumption: "503 km",
    price: "109 900 €",
    image: "https://images.unsplash.com/photo-1617814065893-00757125efab?auto=format&fit=crop&w=900&q=85",
    description: "Une grand tourisme électrique au dessin sculpté et aux performances spectaculaires.",
  },
  {
    brand: "BMW",
    model: "X5",
    year: "2025",
    energy: "Diesel",
    power: "298 ch",
    acceleration: "6.1 s",
    consumption: "7.2 L",
    price: "86 500 €",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85",
    description: "Un SUV polyvalent, spacieux et puissant, pensé pour les grands voyages en famille.",
  },
  {
    brand: "Volkswagen",
    model: "Golf GTI",
    year: "2025",
    energy: "Essence",
    power: "265 ch",
    acceleration: "5.9 s",
    consumption: "8.1 L",
    price: "47 000 €",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=85",
    description: "La compacte sportive par excellence, précise, pratique et incroyablement attachante.",
  },
];

const grid = document.querySelector("#carGrid");
const resultCount = document.querySelector("#resultCount");
const dialog = document.querySelector("#carDialog");
const dialogContent = document.querySelector("#dialogContent");
let visibleCars = [...cars];

function renderCars(list) {
  visibleCars = list;
  resultCount.textContent = `${list.length} véhicule${list.length > 1 ? "s" : ""}`;

  if (!list.length) {
    grid.innerHTML = '<div class="empty-state">Aucun modèle ne correspond à votre recherche.</div>';
    return;
  }

  grid.innerHTML = list.map((car, index) => `
    <article class="car-card" data-index="${cars.indexOf(car)}" tabindex="0">
      <div class="car-image">
        <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
        <span class="energy-badge">${car.energy}</span>
        <button class="favorite" type="button" aria-label="Ajouter ${car.brand} ${car.model} aux favoris">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>
        </button>
      </div>
      <div class="car-info">
        <div class="car-title-row">
          <h3>${car.brand} ${car.model}</h3>
          <span>${car.year}</span>
        </div>
        <div class="car-specs">
          <div class="spec"><strong>${car.power}</strong><span>Puissance</span></div>
          <div class="spec"><strong>${car.acceleration}</strong><span>0 à 100 km/h</span></div>
          <div class="spec"><strong>${car.consumption}</strong><span>${car.energy === "Électrique" ? "Autonomie" : "Conso."}</span></div>
        </div>
      </div>
    </article>
  `).join("");
}

function openCar(car) {
  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <img src="${car.image}" alt="${car.brand} ${car.model}">
      <div class="dialog-details">
        <p class="eyebrow">${car.brand} — ${car.year}</p>
        <h2>${car.model}</h2>
        <p class="price">À partir de ${car.price}</p>
        <p class="description">${car.description}</p>
        <div class="dialog-specs">
          <div><span>Énergie</span><strong>${car.energy}</strong></div>
          <div><span>Puissance</span><strong>${car.power}</strong></div>
          <div><span>0 à 100 km/h</span><strong>${car.acceleration}</strong></div>
          <div><span>${car.energy === "Électrique" ? "Autonomie" : "Consommation"}</span><strong>${car.consumption}</strong></div>
        </div>
      </div>
    </div>
  `;
  dialog.showModal();
}

grid.addEventListener("click", (event) => {
  const favorite = event.target.closest(".favorite");
  if (favorite) {
    event.stopPropagation();
    favorite.classList.toggle("active");
    return;
  }
  const card = event.target.closest(".car-card");
  if (card) openCar(cars[Number(card.dataset.index)]);
});

grid.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.closest(".car-card")) {
    const card = event.target.closest(".car-card");
    openCar(cars[Number(card.dataset.index)]);
  }
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = document.querySelector("#searchInput").value.trim().toLowerCase();
  const energy = document.querySelector("#energyFilter").value;
  const filtered = cars.filter((car) => {
    const matchesText = `${car.brand} ${car.model}`.toLowerCase().includes(query);
    const matchesEnergy = energy === "all" || car.energy === energy;
    return matchesText && matchesEnergy;
  });
  renderCars(filtered);
  document.querySelector("#catalogue").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#prevButton").addEventListener("click", () => {
  grid.scrollBy({ left: -360, behavior: "smooth" });
});
document.querySelector("#nextButton").addEventListener("click", () => {
  grid.scrollBy({ left: 360, behavior: "smooth" });
});

renderCars(cars);
