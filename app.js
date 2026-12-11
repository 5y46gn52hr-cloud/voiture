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
const compareDialog = document.querySelector("#compareDialog");
const compareContent = document.querySelector("#compareContent");
let savedFavorites = [];
try {
  const savedValue = JSON.parse(localStorage.getItem("voiture-favorites") || "[]");
  if (Array.isArray(savedValue)) savedFavorites = savedValue.filter((value) => typeof value === "string");
} catch (error) {
  console.error("Impossible de lire les favoris enregistrés.", error);
}
const favorites = new Set(savedFavorites);
const comparedCars = new Set();
let activeViewer;
let threeModules;
let viewerGeneration = 0;
let showingFavorites = false;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function renderCars(list) {
  resultCount.textContent = `${list.length} véhicule${list.length > 1 ? "s" : ""}`;

  if (!list.length) {
    const query = document.querySelector("#searchInput").value.trim();
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(`${query} fiche technique voiture`)}`;
    grid.innerHTML = `<div class="empty-state">Aucun modèle du catalogue ne correspond à votre recherche.${query ? `<br><a href="${searchUrl}" target="_blank" rel="noopener noreferrer">Rechercher « ${escapeHTML(query)} » sur le web ↗</a>` : ""}</div>`;
    return;
  }

  grid.innerHTML = list.map((car) => `
    <article class="car-card" data-index="${cars.indexOf(car)}" tabindex="0">
      <div class="car-image">
        <img src="${car.image}" alt="${escapeHTML(`${car.brand} ${car.model}`)}" loading="lazy">
        <span class="energy-badge">${car.energy}</span>
        <button class="favorite${favorites.has(car.model) ? " active" : ""}" type="button" aria-label="${favorites.has(car.model) ? "Retirer" : "Ajouter"} ${car.brand} ${car.model} ${favorites.has(car.model) ? "des" : "aux"} favoris" aria-pressed="${favorites.has(car.model)}">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>
        </button>
        <button class="compare-toggle${comparedCars.has(car.model) ? " selected" : ""}" type="button" aria-pressed="${comparedCars.has(car.model)}">${comparedCars.has(car.model) ? "✓ Comparer" : "+ Comparer"}</button>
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

function updateCompareDock() {
  const dock = document.querySelector("#comparateur");
  const count = comparedCars.size;
  dock.hidden = count === 0;
  document.querySelector("#compareSelection").textContent = [...comparedCars]
    .map((model) => cars.find((car) => car.model === model))
    .filter(Boolean)
    .map((car) => `${car.brand} ${car.model}`)
    .join(" · ") || "Sélectionnez jusqu'à 3 voitures";
  document.querySelector("#compareButtonCount").textContent = count;
  document.querySelector("#compareNavCount").textContent = count;
  document.querySelector("#openCompare").disabled = count < 2;
}

function stopViewer() {
  viewerGeneration += 1;
  if (!activeViewer) return;
  activeViewer.stop();
  activeViewer = undefined;
}

async function loadThreeModules() {
  if (!threeModules) {
    threeModules = Promise.all([
      import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"),
      import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js"),
    ]).then(([THREE, controls]) => ({ THREE, OrbitControls: controls.OrbitControls }));
  }
  return threeModules;
}

function addCarModel(THREE, scene, car) {
  const paintColors = {
    Porsche: 0xb94a38, "Mercedes-Benz": 0x767d85, Tesla: 0x3e454d,
    Audi: 0x687883, BMW: 0x4f7390, Volkswagen: 0x7890a0,
    Renault: 0x7787a0, Peugeot: 0x75808b, Toyota: 0x6f8580,
  };
  const paint = new THREE.MeshStandardMaterial({
    color: paintColors[car.brand] || 0x65746e,
    metalness: 0.62,
    roughness: 0.28,
  });
  const glass = new THREE.MeshStandardMaterial({ color: 0x26373e, metalness: 0.25, roughness: 0.2 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x20211f, roughness: 0.82 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xc3c7c3, metalness: 0.82, roughness: 0.2 });
  const body = new THREE.Group();
  const addBox = (size, position, material, group = body) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };

  addBox([2.35, 0.48, 4.55], [0, 0.74, 0], paint);
  addBox([2.1, 0.28, 1.15], [0, 0.98, 1.53], paint);
  addBox([1.86, 0.74, 1.92], [0, 1.34, -0.15], paint);
  addBox([1.7, 0.57, 1.77], [0, 1.39, -0.13], glass);
  addBox([2.28, 0.12, 4.25], [0, 0.49, 0], chrome);

  for (const x of [-1.12, 1.12]) {
    for (const z of [-1.48, 1.48]) {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.27, 32), rubber);
      tire.rotation.z = Math.PI / 2;
      tire.position.set(x, 0.52, z);
      tire.castShadow = true;
      body.add(tire);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.29, 24), chrome);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(x * 1.015, 0.52, z);
      body.add(hub);
    }
  }
  const lampMaterial = new THREE.MeshStandardMaterial({ color: 0xf7f0d7, emissive: 0xffe6a3, emissiveIntensity: 0.35 });
  for (const x of [-0.82, 0.82]) {
    addBox([0.38, 0.12, 0.08], [x, 0.83, 2.3], lampMaterial);
    addBox([0.38, 0.1, 0.08], [x, 0.76, -2.3], new THREE.MeshStandardMaterial({ color: 0xa53d37 }));
  }
  scene.add(body);
}

function addEngineModel(THREE, scene, car) {
  const electric = car.energy === "Électrique";
  const metal = new THREE.MeshStandardMaterial({ color: 0x929b99, metalness: 0.75, roughness: 0.3 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x343b3a, metalness: 0.68, roughness: 0.38 });
  const accent = new THREE.MeshStandardMaterial({ color: electric ? 0x62a9a2 : 0xb64c3c, metalness: 0.4, roughness: 0.32 });
  const assembly = new THREE.Group();
  const addShape = (geometry, material, position, rotation = [0, 0, 0]) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    mesh.castShadow = true;
    assembly.add(mesh);
    return mesh;
  };
  addShape(new THREE.BoxGeometry(2.15, 0.85, 1.35), darkMetal, [0, 0.42, 0]);

  if (electric) {
    addShape(new THREE.CylinderGeometry(0.48, 0.48, 1.5, 40), metal, [0, 0.54, 0], [0, 0, Math.PI / 2]);
    addShape(new THREE.CylinderGeometry(0.23, 0.23, 1.56, 32), accent, [0, 0.54, 0], [0, 0, Math.PI / 2]);
    addShape(new THREE.BoxGeometry(1.3, 0.65, 0.72), accent, [0, 1.08, -0.1]);
    for (let index = 0; index < 5; index += 1) {
      addShape(new THREE.TorusGeometry(0.48, 0.035, 8, 40), metal, [0, 0.54, -0.58 + index * 0.29], [Math.PI / 2, 0, 0]);
    }
  } else {
    for (let index = 0; index < 4; index += 1) {
      const x = -0.66 + index * 0.44;
      addShape(new THREE.CylinderGeometry(0.2, 0.2, 0.58, 24), metal, [x, 1.08, -0.1]);
      addShape(new THREE.CylinderGeometry(0.12, 0.12, 0.62, 20), accent, [x, 1.13, -0.1]);
      addShape(new THREE.BoxGeometry(0.25, 0.08, 0.2), darkMetal, [x, 1.4, -0.1]);
    }
    addShape(new THREE.BoxGeometry(1.9, 0.18, 0.42), accent, [0, 1.55, -0.08]);
    const manifold = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.07, 10, 36, Math.PI), metal);
    manifold.position.set(0, 0.68, 0.78);
    manifold.rotation.set(Math.PI / 2, 0, Math.PI);
    assembly.add(manifold);
  }
  scene.add(assembly);
}

async function showViewer(car, view = "car") {
  stopViewer();
  const generation = viewerGeneration;
  const host = dialogContent.querySelector("#vehicleViewer");
  if (!host) return;
  host.innerHTML = '<div class="viewer-fallback">Chargement du modèle 3D…</div>';

  try {
    const { THREE, OrbitControls } = await loadThreeModules();
    if (generation !== viewerGeneration || !dialog.open || !host.isConnected) return;
    host.innerHTML = `
      <div class="viewer-tabs" role="tablist" aria-label="Modèle 3D">
        <button class="viewer-tab${view === "car" ? " active" : ""}" type="button" data-view="car">Voiture</button>
        <button class="viewer-tab${view === "engine" ? " active" : ""}" type="button" data-view="engine">${car.energy === "Électrique" ? "Moteur électrique" : "Moteur"}</button>
      </div>
      <canvas aria-label="Modèle 3D interactif de ${escapeHTML(`${car.brand} ${car.model}`)}"></canvas>
      <span class="viewer-label">Modèle 3D illustratif · ne représente pas la CAO exacte du constructeur</span>
      <span class="viewer-help">Glisser pour tourner · molette pour zoomer</span>`;

    const canvas = host.querySelector("canvas");
    const scene = new THREE.Scene();
    scene.background = null;
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(6.6, 4.3, 7.7);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.target.set(0, 0.7, 0);
    controls.minDistance = 3.6;
    controls.maxDistance = 13;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x7d817a, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.1);
    keyLight.position.set(4, 8, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0xe9e8e1, roughness: 0.92 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    floor.receiveShadow = true;
    scene.add(floor);
    if (view === "car") addCarModel(THREE, scene, car);
    else addEngineModel(THREE, scene, car);

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(canvas.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();
    let frameId;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();
    activeViewer = {
      stop() {
        cancelAnimationFrame(frameId);
        resizeObserver.disconnect();
        controls.dispose();
        renderer.dispose();
        scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          if (object.material) {
            for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
              material.dispose();
            }
          }
        });
      },
    };
    host.querySelectorAll(".viewer-tab").forEach((tab) => {
      tab.addEventListener("click", () => showViewer(car, tab.dataset.view));
    });
  } catch (error) {
    console.error("Impossible de charger le visualiseur 3D.", error);
    if (host.isConnected) {
      host.innerHTML = '<div class="viewer-fallback">Le modèle 3D nécessite une connexion internet et un navigateur compatible WebGL.</div>';
    }
  }
}

function openCar(car) {
  stopViewer();
  const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(`${car.brand} ${car.model} ${car.year} fiche technique constructeur`)}`;
  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <div class="viewer" id="vehicleViewer"></div>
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
        <a class="online-specs" href="${searchUrl}" target="_blank" rel="noopener noreferrer">Vérifier / compléter les specs en ligne ↗</a>
        <p class="spec-note">Les caractéristiques et prix sont indicatifs et peuvent varier selon la version et le marché. Vérifiez-les auprès du constructeur.</p>
      </div>
    </div>
  `;
  dialog.showModal();
  showViewer(car);
}

grid.addEventListener("click", (event) => {
  const favorite = event.target.closest(".favorite");
  if (favorite) {
    event.stopPropagation();
    const card = favorite.closest(".car-card");
    const car = cars[Number(card.dataset.index)];
    if (favorites.has(car.model)) favorites.delete(car.model);
    else favorites.add(car.model);
    try {
      localStorage.setItem("voiture-favorites", JSON.stringify([...favorites]));
    } catch (error) {
      console.error("Impossible d'enregistrer les favoris dans ce navigateur.", error);
    }
    renderCars(getFilteredCars());
    return;
  }
  const compareToggle = event.target.closest(".compare-toggle");
  if (compareToggle) {
    event.stopPropagation();
    const card = compareToggle.closest(".car-card");
    const car = cars[Number(card.dataset.index)];
    if (comparedCars.has(car.model)) comparedCars.delete(car.model);
    else if (comparedCars.size < 3) comparedCars.add(car.model);
    else {
      document.querySelector("#compareSelection").textContent = "Vous pouvez comparer 3 voitures maximum.";
      return;
    }
    updateCompareDock();
    renderCars(getFilteredCars());
    return;
  }
  const card = event.target.closest(".car-card");
  if (card) openCar(cars[Number(card.dataset.index)]);
});

grid.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.matches(".car-card")) {
    const card = event.target.closest(".car-card");
    openCar(cars[Number(card.dataset.index)]);
  }
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", stopViewer);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function getFilteredCars() {
  const query = document.querySelector("#searchInput").value.trim().toLocaleLowerCase("fr");
  const energy = document.querySelector("#energyFilter").value;
  const filtered = cars.filter((car) => {
    const matchesText = `${car.brand} ${car.model}`.toLocaleLowerCase("fr").includes(query);
    const matchesEnergy = energy === "all" || car.energy === energy;
    const matchesFavorites = !showingFavorites || favorites.has(car.model);
    return matchesText && matchesEnergy && matchesFavorites;
  });
  const sort = document.querySelector("#sortFilter").value;
  if (sort === "price-asc") filtered.sort((a, b) => Number(a.price.replace(/\D/g, "")) - Number(b.price.replace(/\D/g, "")));
  if (sort === "price-desc") filtered.sort((a, b) => Number(b.price.replace(/\D/g, "")) - Number(a.price.replace(/\D/g, "")));
  if (sort === "power-desc") filtered.sort((a, b) => Number(b.power.replace(/\D/g, "")) - Number(a.power.replace(/\D/g, "")));
  return filtered;
}

function searchCars() {
  renderCars(getFilteredCars());
}

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  searchCars();
  document.querySelector("#catalogue").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#searchInput").addEventListener("input", searchCars);
document.querySelector("#energyFilter").addEventListener("change", searchCars);
document.querySelector("#sortFilter").addEventListener("change", searchCars);
document.querySelector("#favoritesButton").addEventListener("click", () => {
  showingFavorites = !showingFavorites;
  document.querySelector("#favoritesButton").classList.toggle("active", showingFavorites);
  document.querySelector("#favoritesButton").setAttribute("aria-label", showingFavorites ? "Afficher tous les véhicules" : "Afficher les favoris");
  searchCars();
  document.querySelector("#catalogue").scrollIntoView({ behavior: "smooth" });
});
const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Ouvrir le menu" : "Fermer le menu");
  document.querySelector(".nav-links").classList.toggle("open", !isExpanded);
});
document.querySelector(".nav-links").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    document.querySelector(".nav-links").classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
  }
});
document.querySelector("#clearCompare").addEventListener("click", () => {
  comparedCars.clear();
  updateCompareDock();
  searchCars();
});
document.querySelector("#openCompare").addEventListener("click", () => {
  const selected = cars.filter((car) => comparedCars.has(car.model));
  if (selected.length < 2) return;
  const rows = [
    ["Prix", (car) => `À partir de ${car.price}`],
    ["Énergie", (car) => car.energy],
    ["Puissance", (car) => car.power],
    ["0 à 100 km/h", (car) => car.acceleration],
    ["Autonomie / consommation", (car) => car.consumption],
    ["Carrosserie", (car) => car.body],
    ["Transmission", (car) => car.transmission],
    ["Places", (car) => car.seats],
    ["Coffre", (car) => car.trunk],
  ];
  compareContent.innerHTML = `
    <p class="eyebrow">COMPARATEUR</p>
    <h2>Les modèles face à face</h2>
    <table class="compare-table">
      <thead><tr><th scope="col">Caractéristiques</th>${selected.map((car) => `<th scope="col"><img class="compare-car-image" src="${car.image}" alt=""><span>${car.brand} ${car.model}</span></th>`).join("")}</tr></thead>
      <tbody>${rows.map(([label, value]) => `<tr><th scope="row">${label}</th>${selected.map((car) => `<td>${value(car)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
    <p class="compare-source">Données indicatives issues de la sélection du catalogue, pour les versions affichées. <a href="https://www.google.com/search?q=${encodeURIComponent(selected.map((car) => `${car.brand} ${car.model} fiche technique`).join(" vs "))}" target="_blank" rel="noopener noreferrer">Rechercher ces modèles et vérifier les données en ligne ↗</a></p>`;
  compareDialog.showModal();
});
document.querySelector(".compare-close").addEventListener("click", () => compareDialog.close());
compareDialog.addEventListener("click", (event) => {
  if (event.target === compareDialog) compareDialog.close();
});

updateCompareDock();
renderCars(cars);
