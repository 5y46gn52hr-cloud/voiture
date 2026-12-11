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
    body: "Coupé",
    transmission: "Automatique",
    seats: "2 places",
    trunk: "132 L",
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
    body: "Berline",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "315 L",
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
    body: "Berline",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "594 L",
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
    body: "Berline",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "405 L",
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
    body: "SUV",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "650 L",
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
    body: "Compacte",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "374 L",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=85",
    description: "La compacte sportive par excellence, précise, pratique et incroyablement attachante.",
  },
  {
    brand: "Renault",
    model: "Clio",
    year: "2025",
    energy: "Hybride",
    power: "145 ch",
    acceleration: "9.3 s",
    consumption: "4.2 L",
    price: "23 900 €",
    body: "Citadine",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "301 L",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
    description: "Une citadine polyvalente et économe, aussi à l'aise en ville que sur route.",
  },
  {
    brand: "Peugeot",
    model: "208",
    year: "2025",
    energy: "Essence",
    power: "100 ch",
    acceleration: "10.1 s",
    consumption: "5.2 L",
    price: "22 150 €",
    body: "Citadine",
    transmission: "Manuelle",
    seats: "5 places",
    trunk: "309 L",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
    description: "Une citadine compacte au style affirmé, facile à vivre au quotidien.",
  },
  {
    brand: "Toyota",
    model: "Yaris",
    year: "2025",
    energy: "Hybride",
    power: "116 ch",
    acceleration: "9.7 s",
    consumption: "3.8 L",
    price: "24 450 €",
    body: "Citadine",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "286 L",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85",
    description: "Une hybride agile et sobre, pensée pour les déplacements urbains.",
  },
  {
    brand: "Toyota",
    model: "Corolla",
    year: "2025",
    energy: "Hybride",
    power: "140 ch",
    acceleration: "9.2 s",
    consumption: "4.4 L",
    price: "32 000 €",
    body: "Berline",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "361 L",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
    description: "Une berline hybride fiable et confortable pour les trajets de tous les jours.",
  },
  {
    brand: "Toyota",
    model: "RAV4",
    year: "2025",
    energy: "Hybride",
    power: "218 ch",
    acceleration: "8.1 s",
    consumption: "5.7 L",
    price: "45 990 €",
    body: "SUV",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "580 L",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85",
    description: "Un SUV familial spacieux qui associe polyvalence et motorisation hybride.",
  },
  {
    brand: "Peugeot",
    model: "3008",
    year: "2025",
    energy: "Hybride",
    power: "136 ch",
    acceleration: "10.2 s",
    consumption: "5.5 L",
    price: "38 490 €",
    body: "SUV",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "520 L",
    image: "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?auto=format&fit=crop&w=900&q=85",
    description: "Un SUV familial moderne avec un habitacle spacieux et une conduite confortable.",
  },
  {
    brand: "Renault",
    model: "Megane E-Tech",
    year: "2025",
    energy: "Électrique",
    power: "220 ch",
    acceleration: "7.4 s",
    consumption: "468 km",
    price: "39 000 €",
    body: "Compacte",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "440 L",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85",
    description: "Une compacte électrique moderne, adaptée aux trajets quotidiens comme aux escapades.",
  },
  {
    brand: "Hyundai",
    model: "IONIQ 5",
    year: "2025",
    energy: "Électrique",
    power: "229 ch",
    acceleration: "7.5 s",
    consumption: "570 km",
    price: "46 500 €",
    body: "SUV",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "520 L",
    image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=900&q=85",
    description: "Un SUV électrique spacieux avec une silhouette distinctive et une grande autonomie.",
  },
  {
    brand: "Kia",
    model: "EV6",
    year: "2025",
    energy: "Électrique",
    power: "229 ch",
    acceleration: "7.3 s",
    consumption: "528 km",
    price: "44 990 €",
    body: "Crossover",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "490 L",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85",
    description: "Un crossover électrique polyvalent qui combine confort et recharge rapide.",
  },
  {
    brand: "Dacia",
    model: "Sandero",
    year: "2025",
    energy: "Essence",
    power: "100 ch",
    acceleration: "11.7 s",
    consumption: "5.3 L",
    price: "13 290 €",
    body: "Citadine",
    transmission: "Manuelle",
    seats: "5 places",
    trunk: "328 L",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=85",
    description: "Une voiture simple et spacieuse qui privilégie l'essentiel et le budget maîtrisé.",
  },
  {
    brand: "Fiat",
    model: "500e",
    year: "2025",
    energy: "Électrique",
    power: "118 ch",
    acceleration: "9.0 s",
    consumption: "320 km",
    price: "29 900 €",
    body: "Citadine",
    transmission: "Automatique",
    seats: "4 places",
    trunk: "185 L",
    image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=900&q=85",
    description: "Une petite électrique au style rétro, parfaite pour se faufiler en ville.",
  },
  {
    brand: "Škoda",
    model: "Octavia",
    year: "2025",
    energy: "Diesel",
    power: "150 ch",
    acceleration: "8.7 s",
    consumption: "4.6 L",
    price: "36 500 €",
    body: "Berline",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "600 L",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    description: "Une berline généreuse et pratique, appréciée pour son confort sur longue distance.",
  },
  {
    brand: "Volvo",
    model: "XC60",
    year: "2025",
    energy: "Hybride",
    power: "350 ch",
    acceleration: "5.7 s",
    consumption: "2.9 L",
    price: "69 900 €",
    body: "SUV",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "468 L",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
    description: "Un SUV premium confortable qui associe sécurité et motorisation hybride rechargeable.",
  },
  {
    brand: "Ford",
    model: "Mustang Mach-E",
    year: "2025",
    energy: "Électrique",
    power: "269 ch",
    acceleration: "6.3 s",
    consumption: "600 km",
    price: "59 990 €",
    body: "SUV",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "402 L",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=85",
    description: "Un SUV électrique dynamique qui reprend l'esprit sportif de la Mustang.",
  },
  {
    brand: "Citroën",
    model: "C3",
    year: "2025",
    energy: "Essence",
    power: "100 ch",
    acceleration: "10.6 s",
    consumption: "5.6 L",
    price: "15 240 €",
    body: "Citadine",
    transmission: "Manuelle",
    seats: "5 places",
    trunk: "310 L",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
    description: "Une citadine accessible et confortable, pensée pour simplifier les trajets quotidiens.",
  },
  {
    brand: "Honda",
    model: "Civic",
    year: "2025",
    energy: "Hybride",
    power: "184 ch",
    acceleration: "7.8 s",
    consumption: "4.7 L",
    price: "37 700 €",
    body: "Berline",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "410 L",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
    description: "Une berline hybride polyvalente qui privilégie l'efficacité et le plaisir de conduite.",
  },
  {
    brand: "Cupra",
    model: "Formentor",
    year: "2025",
    energy: "Essence",
    power: "150 ch",
    acceleration: "9.0 s",
    consumption: "6.7 L",
    price: "39 990 €",
    body: "SUV",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "450 L",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85",
    description: "Un SUV compact au caractère sportif et à la silhouette affirmée.",
  },
  {
    brand: "Lexus",
    model: "NX",
    year: "2025",
    energy: "Hybride",
    power: "244 ch",
    acceleration: "7.7 s",
    consumption: "5.7 L",
    price: "58 900 €",
    body: "SUV",
    transmission: "Automatique",
    seats: "5 places",
    trunk: "545 L",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85",
    description: "Un SUV hybride premium qui mise sur le confort, le raffinement et la sobriété.",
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
        <p class="car-price">À partir de ${car.price}</p>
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
          <div><span>Carrosserie</span><strong>${car.body}</strong></div>
          <div><span>Boîte</span><strong>${car.transmission}</strong></div>
          <div><span>Places</span><strong>${car.seats}</strong></div>
          <div><span>Volume du coffre</span><strong>${car.trunk}</strong></div>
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

function searchCars() {
  const query = document.querySelector("#searchInput").value.trim().toLowerCase();
  const energy = document.querySelector("#energyFilter").value;
  const filtered = cars.filter((car) => {
    const matchesText = `${car.brand} ${car.model}`.toLowerCase().includes(query);
    const matchesEnergy = energy === "all" || car.energy === energy;
    return matchesText && matchesEnergy;
  });
  renderCars(filtered);
}

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  searchCars();
  document.querySelector("#catalogue").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#searchInput").addEventListener("input", searchCars);
document.querySelector("#energyFilter").addEventListener("change", searchCars);

document.querySelector("#prevButton").addEventListener("click", () => {
  grid.scrollBy({ left: -360, behavior: "smooth" });
});
document.querySelector("#nextButton").addEventListener("click", () => {
  grid.scrollBy({ left: 360, behavior: "smooth" });
});

renderCars(cars);
