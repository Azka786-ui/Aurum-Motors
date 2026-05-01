// Real-world inspired showroom inventory. Prices/specs are sample public-market figures.
const cars = [
    {
        name: "Ferrari SF90 Stradale",
        brand: "Ferrari",
        model: "Plug-in Hybrid Hypercar",
        price: "From $524,815",
        color: 0xe8293f,
        accent: "#ff4f66",
        glow: "rgba(255, 79, 102, 0.33)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "Ferrari's electrified flagship blends V8 theatre with three electric motors and track-grade response.",
        specs: {
            Engine: "4.0L Twin-Turbo V8 PHEV",
            Horsepower: "986 HP",
            "Top Speed": "211 MPH",
            "0-60 MPH": "2.5 S"
        },
        interior: ["Curved digital cluster", "Carbon fiber driver zone", "Manettino drive selector", "Performance telemetry"]
    },
    {
        name: "Lamborghini Revuelto",
        brand: "Lamborghini",
        model: "V12 HPEV Flagship",
        price: "From $608,358",
        color: 0x8cff3f,
        accent: "#8cff3f",
        glow: "rgba(140, 255, 63, 0.28)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A new-generation Lamborghini with a naturally aspirated V12, electric torque fill, and fighter-jet geometry.",
        specs: {
            Engine: "6.5L V12 Plug-in Hybrid",
            Horsepower: "1,001 HP",
            "Top Speed": "217+ MPH",
            "0-60 MPH": "2.5 S"
        },
        interior: ["Y-shaped cockpit graphics", "Carbon monofuselage", "Passenger display", "Corsa mode controls"]
    },
    {
        name: "Bugatti Chiron Super Sport",
        brand: "Bugatti",
        model: "W16 Grand Touring Hypercar",
        price: "Approx. $3,900,000",
        color: 0x2778ff,
        accent: "#25d8ff",
        glow: "rgba(37, 216, 255, 0.35)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1566024164372-0281f1133aa6?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1566024164372-0281f1133aa6?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1600712242805-5f78671b24da?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "An ultra-fast grand tourer engineered for composure at speeds most cars never approach.",
        specs: {
            Engine: "8.0L Quad-Turbo W16",
            Horsepower: "1,578 HP",
            "Top Speed": "273 MPH",
            "0-60 MPH": "2.4 S"
        },
        interior: ["C-line cabin architecture", "Beluga leather", "Machined aluminum switchgear", "Bespoke audio chamber"]
    },
    {
        name: "Rolls-Royce Spectre",
        brand: "Rolls-Royce",
        model: "Ultra-Luxury Electric Coupe",
        price: "From $422,750",
        color: 0xd7b46a,
        accent: "#d7b46a",
        glow: "rgba(215, 180, 106, 0.3)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A silent electric coupe that turns travel into a private architectural space.",
        specs: {
            Engine: "Dual-Motor Electric",
            Horsepower: "577 HP",
            "Top Speed": "155 MPH",
            "0-60 MPH": "4.4 S"
        },
        interior: ["Starlight doors", "Planar suspension tuning", "Illuminated fascia", "Bespoke leather atelier"]
    },
    {
        name: "Porsche 911 Turbo S",
        brand: "Porsche",
        model: "992 Performance Coupe",
        price: "From $230,400",
        color: 0xbfc8d9,
        accent: "#cfd7e8",
        glow: "rgba(207, 215, 232, 0.28)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A daily-drivable supercar benchmark with devastating launch control and timeless proportions.",
        specs: {
            Engine: "3.7L Twin-Turbo Flat-6",
            Horsepower: "640 HP",
            "Top Speed": "205 MPH",
            "0-60 MPH": "2.6 S"
        },
        interior: ["Sport Chrono package", "Adaptive sport seats", "Burmester audio", "Track precision displays"]
    },
    {
        name: "McLaren Artura",
        brand: "McLaren",
        model: "Hybrid Supercar",
        price: "From $238,000",
        color: 0xff7b23,
        accent: "#ff8a2a",
        glow: "rgba(255, 138, 42, 0.28)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A lightweight hybrid supercar focused on precision, agility, and an uncluttered cockpit.",
        specs: {
            Engine: "3.0L Twin-Turbo V6 Hybrid",
            Horsepower: "671 HP",
            "Top Speed": "205 MPH",
            "0-60 MPH": "3.0 S"
        },
        interior: ["Minimalist driver binnacle", "Carbon lightweight architecture", "ClubSport seating", "Track telemetry"]
    },
    {
        name: "Ferrari 812 Competizione",
        brand: "Ferrari",
        model: "Limited V12 Berlinetta",
        price: "Approx. $601,570",
        color: 0xd61f2c,
        accent: "#ff3448",
        glow: "rgba(255, 52, 72, 0.3)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A front-engine Ferrari V12 special with savage response, sculpted aero, and collector-grade rarity.",
        specs: {
            Engine: "6.5L Naturally Aspirated V12",
            Horsepower: "819 HP",
            "Top Speed": "211 MPH",
            "0-60 MPH": "2.8 S"
        },
        interior: ["Carbon racing seats", "Gate-inspired controls", "Alcantara cockpit", "Track-focused telemetry"]
    },
    {
        name: "Lamborghini Huracan STO",
        brand: "Lamborghini",
        model: "Track-Bred Super Trofeo",
        price: "From $342,000",
        color: 0x2ee6ff,
        accent: "#2ee6ff",
        glow: "rgba(46, 230, 255, 0.28)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "Race-car aero and naturally aspirated V10 drama wrapped in a road-legal Lamborghini shell.",
        specs: {
            Engine: "5.2L Naturally Aspirated V10",
            Horsepower: "631 HP",
            "Top Speed": "193 MPH",
            "0-60 MPH": "3.0 S"
        },
        interior: ["Carbon shell seats", "Racing harness option", "Telemetry recorder", "Lightweight door pulls"]
    },
    {
        name: "Rolls-Royce Phantom",
        brand: "Rolls-Royce",
        model: "Extended Series II",
        price: "From $493,000",
        color: 0xf2f0e8,
        accent: "#f2dca0",
        glow: "rgba(242, 220, 160, 0.28)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "The definitive chauffeur-driven luxury saloon, engineered around silence, craft, and presence.",
        specs: {
            Engine: "6.75L Twin-Turbo V12",
            Horsepower: "563 HP",
            "Top Speed": "155 MPH",
            "0-60 MPH": "5.1 S"
        },
        interior: ["Gallery dashboard", "Starlight headliner", "Rear theatre seating", "Bespoke veneer suite"]
    },
    {
        name: "McLaren 750S",
        brand: "McLaren",
        model: "Lightweight Supercar",
        price: "From $324,000",
        color: 0xff6a00,
        accent: "#ff7d1f",
        glow: "rgba(255, 125, 31, 0.3)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A sharper, lighter McLaren supercar with immense twin-turbo punch and hydraulic steering feel.",
        specs: {
            Engine: "4.0L Twin-Turbo V8",
            Horsepower: "740 HP",
            "Top Speed": "206 MPH",
            "0-60 MPH": "2.7 S"
        },
        interior: ["Carbon fiber monocoque", "Driver-focused display", "Bowers & Wilkins audio", "Launch control suite"]
    },
    {
        name: "Porsche Taycan Turbo GT",
        brand: "Porsche",
        model: "Electric Performance Sedan",
        price: "From $230,000",
        color: 0xb9f2ff,
        accent: "#69e7ff",
        glow: "rgba(105, 231, 255, 0.3)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "Porsche's most extreme electric sedan, built for brutal acceleration and circuit-ready composure.",
        specs: {
            Engine: "Dual-Motor Electric",
            Horsepower: "1,092 HP",
            "Top Speed": "190 MPH",
            "0-60 MPH": "2.2 S"
        },
        interior: ["Race-Tex trim", "Lightweight bucket seats", "Attack Mode controls", "Curved digital cockpit"]
    },
    {
        name: "Aston Martin Valkyrie",
        brand: "Aston Martin",
        model: "Formula-Inspired Hypercar",
        price: "Approx. $3,500,000",
        color: 0x00a878,
        accent: "#00e0a0",
        glow: "rgba(0, 224, 160, 0.28)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A road-legal aero prototype with a Cosworth V12, extreme downforce, and a pure racing posture.",
        specs: {
            Engine: "6.5L Naturally Aspirated V12 Hybrid",
            Horsepower: "1,160 HP",
            "Top Speed": "220 MPH",
            "0-60 MPH": "2.5 S"
        },
        interior: ["F1-style steering wheel", "Six-point harnesses", "Carbon tub cockpit", "Minimalist race displays"]
    },
    {
        name: "Bentley Continental GT Speed",
        brand: "Bentley",
        model: "Grand Touring Coupe",
        price: "From $302,100",
        color: 0x5b4a2f,
        accent: "#c7a76c",
        glow: "rgba(199, 167, 108, 0.28)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A lavish grand tourer with effortless power, hand-finished materials, and long-distance authority.",
        specs: {
            Engine: "4.0L Twin-Turbo V8 Hybrid",
            Horsepower: "771 HP",
            "Top Speed": "208 MPH",
            "0-60 MPH": "3.1 S"
        },
        interior: ["Diamond quilted leather", "Rotating display", "Naim audio", "Open-pore veneer"]
    },
    {
        name: "Mercedes-AMG One",
        brand: "Mercedes-AMG",
        model: "Formula 1 Hybrid Hypercar",
        price: "Approx. $2,720,000",
        color: 0xcfd3da,
        accent: "#9de8ff",
        glow: "rgba(157, 232, 255, 0.3)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A road-going Formula 1 powertrain experience wrapped in active aero and carbon intensity.",
        specs: {
            Engine: "1.6L Turbo V6 Plug-in Hybrid",
            Horsepower: "1,049 HP",
            "Top Speed": "219 MPH",
            "0-60 MPH": "2.9 S"
        },
        interior: ["F1 steering controls", "Carbon bucket seats", "Track drive programs", "Active aero interface"]
    },
    {
        name: "Maserati MC20 Cielo",
        brand: "Maserati",
        model: "Carbon Spyder Supercar",
        price: "From $276,995",
        color: 0x6fd8ff,
        accent: "#6fd8ff",
        glow: "rgba(111, 216, 255, 0.28)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "An open-air Italian supercar with a carbon tub, butterfly doors, and a jewel-like twin-turbo V6.",
        specs: {
            Engine: "3.0L Twin-Turbo Nettuno V6",
            Horsepower: "621 HP",
            "Top Speed": "199 MPH",
            "0-60 MPH": "2.9 S"
        },
        interior: ["Electrochromic glass roof", "Carbon fiber cockpit", "Sonus faber audio", "Drive mode selector"]
    },
    {
        name: "Koenigsegg Jesko Absolut",
        brand: "Koenigsegg",
        model: "Megacar Top-Speed Coupe",
        price: "Approx. $3,400,000",
        color: 0xf4f7ff,
        accent: "#b7c8ff",
        glow: "rgba(183, 200, 255, 0.3)",
        modelUrl: "https://threejs.org/examples/models/gltf/ferrari.glb",
        image: "https://images.unsplash.com/photo-1600705722908-bab746f21c68?auto=format&fit=crop&w=1200&q=82",
        gallery: [
            "https://images.unsplash.com/photo-1600705722908-bab746f21c68?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1566024164372-0281f1133aa6?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1600712242805-5f78671b24da?auto=format&fit=crop&w=1400&q=85"
        ],
        description: "A low-drag Swedish megacar engineered for extreme velocity and obsessive aerodynamic efficiency.",
        specs: {
            Engine: "5.0L Twin-Turbo V8",
            Horsepower: "1,600 HP",
            "Top Speed": "300+ MPH",
            "0-60 MPH": "2.5 S"
        },
        interior: ["SmartCluster displays", "Dihedral synchro-helix doors", "Carbon monocoque", "Track telemetry suite"]
    }
];

const scenes = new Set();
let activeModalScene = null;
let activeGallery = { car: null, index: 0 };
let searchState = { query: "", matches: [], featuredIndex: 0 };
let audioContext = null;
let musicNodes = null;
const imageFallback = "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=85";

document.addEventListener("DOMContentLoaded", () => {
    renderCars(cars);
    initSearch();
    initNavigation();
    initScrollEffects();
    initMusicToggle();
    initContactForm();
    initCursorGlow();
    initParticles();
    waitForLibraries(initThreeExperience);

    window.addEventListener("load", () => {
        document.getElementById("loader").classList.add("hidden");
    });
});

function waitForLibraries(callback) {
    const ready = () => window.THREE && window.gsap;
    if (ready()) {
        callback();
        return;
    }

    const timer = setInterval(() => {
        if (ready()) {
            clearInterval(timer);
            callback();
        }
    }, 50);
}

function renderCars(collection, options = {}) {
    const grid = document.getElementById("carsGrid");
    const noResults = document.getElementById("noResults");
    const activeSearch = Boolean(options.query);
    const matchIndexes = new Set((options.matches || []).map((car) => cars.indexOf(car)));
    const featuredCar = options.featured || null;

    noResults.hidden = !activeSearch || (options.matches || collection).length > 0;
    grid.classList.toggle("search-active", activeSearch && matchIndexes.size > 0);
    grid.classList.toggle("single-result", activeSearch && collection.length === 1);
    grid.innerHTML = collection.map((car) => `
        <article class="car-card reveal filter-enter ${activeSearch && !matchIndexes.has(cars.indexOf(car)) ? "is-dimmed" : ""} ${matchIndexes.has(cars.indexOf(car)) ? "is-match" : ""} ${featuredCar === car ? "is-featured" : ""}" style="--accent:${car.accent};--glow:${car.glow}" tabindex="0" data-car="${cars.indexOf(car)}">
            <picture class="car-visual" aria-hidden="true">
                <img src="${car.image}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${imageFallback}'">
                <span class="image-label">
                    <strong>${car.name}</strong>
                    <span>${car.model}</span>
                </span>
            </picture>
            <div class="car-content">
                <span class="model">${car.model}</span>
                <h3>${car.name}</h3>
                <p>${car.description}</p>
                <strong class="price">${car.price}</strong>
                <span class="card-link">View 360 Preview</span>
            </div>
        </article>
    `).join("");

    grid.querySelectorAll(".car-card").forEach((card) => {
        const open = () => openCarModal(Number(card.dataset.car));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                open();
            }
        });
    });
}

function initSearch() {
    const input = document.getElementById("carSearch");
    const suggestions = document.getElementById("searchSuggestions");

    input.addEventListener("input", () => {
        applySearch(input.value.trim());
    });

    input.addEventListener("focus", () => {
        renderSuggestions(input.value.trim(), filterCars(input.value.trim()));
    });

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".search-panel")) {
            suggestions.classList.remove("open");
            input.setAttribute("aria-expanded", "false");
        }
    });
}

function applySearch(query, featuredIndex = 0) {
    const input = document.getElementById("carSearch");
    const matches = filterCars(query);
    const normalizedIndex = Math.min(Math.max(featuredIndex, 0), Math.max(matches.length - 1, 0));

    searchState = { query, matches, featuredIndex: normalizedIndex };
    renderCars(query ? matches : cars, {
        query,
        matches,
        featured: matches[normalizedIndex]
    });
    renderSuggestions(query, matches);
    input.setAttribute("aria-expanded", String(query.length > 0 && matches.length > 0));

    if (query && matches.length > 0) {
        const target = document.querySelector(`[data-car="${cars.indexOf(matches[normalizedIndex])}"]`);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (query) {
        document.getElementById("noResults")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

function filterCars(query) {
    if (!query) return cars;
    const normalized = normalizeSearchValue(query);

    return cars.filter((car) => {
        const fields = [car.name, car.model, car.brand];
        return fields.some((value) => fuzzyIncludes(normalizeSearchValue(value), normalized));
    });
}

function normalizeSearchValue(value) {
    return String(value)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}

function fuzzyIncludes(value, query) {
    if (!query) return true;
    if (value.includes(query)) return true;

    const queryParts = query.split(" ").filter(Boolean);
    const valueParts = value.split(" ").filter(Boolean);

    return queryParts.every((part) => {
        if (part.length <= 2) {
            return valueParts.some((word) => word.startsWith(part));
        }

        return valueParts.some((word) => (
            word.includes(part) ||
            part.includes(word) ||
            levenshteinDistance(word.slice(0, Math.max(part.length, 3)), part) <= typoTolerance(part)
        ));
    });
}

function typoTolerance(term) {
    if (term.length <= 4) return 1;
    if (term.length <= 8) return 2;
    return 3;
}

function levenshteinDistance(a, b) {
    const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
    const current = new Array(b.length + 1);

    for (let i = 1; i <= a.length; i += 1) {
        current[0] = i;
        for (let j = 1; j <= b.length; j += 1) {
            current[j] = Math.min(
                previous[j] + 1,
                current[j - 1] + 1,
                previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
            );
        }
        previous.splice(0, previous.length, ...current);
    }

    return previous[b.length];
}

function renderSuggestions(query, matches) {
    const suggestions = document.getElementById("searchSuggestions");

    if (!query || matches.length === 0) {
        suggestions.classList.remove("open");
        suggestions.innerHTML = "";
        return;
    }

    suggestions.innerHTML = matches.slice(0, 5).map((car) => `
        <button class="suggestion-item" type="button" role="option" data-car="${cars.indexOf(car)}">
            <span>
                <strong>${car.name}</strong>
                ${car.brand} / ${car.model}
            </span>
            <span>${car.price}</span>
        </button>
    `).join("");

    suggestions.classList.add("open");
    suggestions.querySelectorAll(".suggestion-item").forEach((button) => {
        button.addEventListener("click", () => {
            const selected = cars[Number(button.dataset.car)];
            const input = document.getElementById("carSearch");
            input.value = selected.name;
            applySearch(selected.name);
            suggestions.classList.remove("open");
            input.setAttribute("aria-expanded", "false");
        });
    });
}

function initNavigation() {
    const navbar = document.getElementById("navbar");
    const progress = document.getElementById("scrollProgress");
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");
    const links = [...navLinks.querySelectorAll("a")];

    navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        navbar.classList.toggle("scrolled", scrollTop > 30);
        progress.style.width = `${Math.min((scrollTop / maxScroll) * 100, 100)}%`;

        const current = links.findLast((link) => {
            const section = document.querySelector(link.getAttribute("href"));
            return section && section.offsetTop - 120 <= scrollTop;
        });

        links.forEach((link) => link.classList.toggle("active", link === current));
    }, { passive: true });
}

function initScrollEffects() {
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray(".reveal").forEach((element) => {
            gsap.to(element, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 86%"
                }
            });
        });

        gsap.to(".hero-ambient", {
            yPercent: 22,
            scrollTrigger: {
                trigger: ".hero",
                scrub: true
            }
        });

        gsap.utils.toArray(".car-card").forEach((card) => {
            gsap.fromTo(card, {
                opacity: 0,
                y: 34,
                scale: 0.98
            }, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 88%"
                }
            });
        });
    } else {
        document.querySelectorAll(".reveal").forEach((element) => {
            element.style.opacity = 1;
            element.style.transform = "none";
        });
    }
}

function initThreeExperience() {
    const heroScene = createCarScene(document.getElementById("heroCar"), cars[0], {
        scale: 1.25,
        cameraZ: 7.2,
        autoRotate: true
    });
    scenes.add(heroScene);

    window.addEventListener("resize", () => {
        scenes.forEach((scene) => scene.resize());
    });
}

function createCarScene(container, car, options = {}) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    const group = new THREE.Group();
    const pointer = { down: false, x: 0, targetY: 0 };
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    camera.position.set(0, 2.1, options.cameraZ || 7);
    scene.add(new THREE.AmbientLight(0xffffff, 0.72));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(car.color, 2.4, 12);
    rimLight.position.set(-4, 2, 3);
    scene.add(rimLight);

    // Draw a lightweight local concept immediately, then replace it with the CDN GLB.
    buildConceptCar(group, car.color, options.scale || 1);
    if (window.THREE.GLTFLoader && car.modelUrl) {
        loadGltfCar(group, car, options.scale || 1);
    }
    scene.add(group);

    const floor = new THREE.Mesh(
        new THREE.CylinderGeometry(3.8, 3.8, 0.04, 96),
        new THREE.MeshStandardMaterial({
            color: 0x07080d,
            metalness: 0.7,
            roughness: 0.34,
            transparent: true,
            opacity: 0.62
        })
    );
    floor.position.y = -0.78;
    scene.add(floor);

    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(3.8, 0.01, 8, 128),
        new THREE.MeshBasicMaterial({ color: car.color, transparent: true, opacity: 0.7 })
    );
    ring.position.y = -0.74;
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);

    function resize() {
        const { width, height } = container.getBoundingClientRect();
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
    }

    function animate() {
        if (!prefersReduced && options.autoRotate !== false && !pointer.down) {
            pointer.targetY += 0.004;
        }

        group.rotation.y += (pointer.targetY - group.rotation.y) * 0.08;
        group.rotation.x += ((pointer.down ? 0.08 : -0.04) - group.rotation.x) * 0.05;
        renderer.render(scene, camera);
        scene.userData.frame = requestAnimationFrame(animate);
    }

    const onPointerDown = (event) => {
        pointer.down = true;
        pointer.x = event.clientX;
        container.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event) => {
        if (!pointer.down) return;
        pointer.targetY += (event.clientX - pointer.x) * 0.012;
        pointer.x = event.clientX;
    };

    const onPointerUp = () => {
        pointer.down = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerUp);

    resize();
    animate();

    return {
        resize,
        destroy() {
            cancelAnimationFrame(scene.userData.frame);
            container.removeEventListener("pointerdown", onPointerDown);
            container.removeEventListener("pointermove", onPointerMove);
            container.removeEventListener("pointerup", onPointerUp);
            container.removeEventListener("pointerleave", onPointerUp);
            renderer.dispose();
            container.innerHTML = "";
        }
    };
}

function loadGltfCar(group, car, scale) {
    const loader = new THREE.GLTFLoader();
    loader.load(
        car.modelUrl,
        (gltf) => {
            const model = gltf.scene;
            const box = new THREE.Box3().setFromObject(model);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());
            const maxAxis = Math.max(size.x, size.y, size.z) || 1;

            model.position.sub(center);
            model.scale.setScalar((3.8 / maxAxis) * scale);
            model.rotation.y = Math.PI;

            model.traverse((child) => {
                if (!child.isMesh) return;
                child.castShadow = true;
                child.receiveShadow = true;
                if (child.material && child.material.color) {
                    child.material.envMapIntensity = 1.4;
                    if (/body|paint|car/i.test(child.name)) {
                        child.material.color.setHex(car.color);
                    }
                }
            });

            group.clear();
            group.add(model);
        },
        undefined,
        () => {
            group.clear();
            buildConceptCar(group, car.color, scale);
        }
    );
}

function buildConceptCar(group, color, scale) {
    // Procedural fallback keeps the showroom polished if the remote GLB is unavailable.
    const paint = new THREE.MeshStandardMaterial({
        color,
        metalness: 0.78,
        roughness: 0.22,
        envMapIntensity: 1
    });
    const glass = new THREE.MeshPhysicalMaterial({
        color: 0x91e8ff,
        metalness: 0.1,
        roughness: 0.04,
        transmission: 0.35,
        transparent: true,
        opacity: 0.48
    });
    const black = new THREE.MeshStandardMaterial({ color: 0x050507, metalness: 0.55, roughness: 0.32 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xe9eef8, metalness: 1, roughness: 0.18 });
    const light = new THREE.MeshBasicMaterial({ color: 0xeffcff });

    group.scale.setScalar(scale);

    const body = roundedBox(3.9, 0.72, 1.5, 0.22, paint);
    body.position.y = 0;
    group.add(body);

    const cabin = roundedBox(1.72, 0.58, 1.18, 0.18, glass);
    cabin.position.set(-0.28, 0.58, 0);
    cabin.scale.z = 0.82;
    group.add(cabin);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.22, 1.28), paint);
    nose.position.set(1.45, 0.18, 0);
    nose.rotation.z = -0.08;
    group.add(nose);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 1.42), paint);
    tail.position.set(-1.72, 0.26, 0);
    tail.rotation.z = 0.08;
    group.add(tail);

    [[1.25, 0.78], [-1.25, 0.78], [1.25, -0.78], [-1.25, -0.78]].forEach(([x, z]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 48), black);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(x, -0.42, z);
        group.add(wheel);

        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.3, 32), chrome);
        rim.rotation.x = Math.PI / 2;
        rim.position.copy(wheel.position);
        group.add(rim);
    });

    const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.05, 1.72), black);
    splitter.position.set(2.04, -0.3, 0);
    group.add(splitter);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.06, 1.66), black);
    wing.position.set(-2.04, 0.68, 0);
    group.add(wing);

    const leftLight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.42), light);
    leftLight.position.set(2.06, 0.13, 0.42);
    group.add(leftLight);

    const rightLight = leftLight.clone();
    rightLight.position.z = -0.42;
    group.add(rightLight);
}

function roundedBox(width, height, depth, radius, material) {
    const shape = new THREE.Shape();
    const x = -width / 2;
    const y = -height / 2;
    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);

    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelSegments: 8,
        bevelSize: 0.06,
        bevelThickness: 0.06
    });
    geometry.center();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.y = Math.PI / 2;
    return mesh;
}

function openCarModal(index) {
    const car = cars[index];
    const modal = document.getElementById("carModal");
    const preview = document.getElementById("modalCar");

    document.getElementById("modalModel").textContent = car.model;
    document.getElementById("modalTitle").textContent = car.name;
    document.getElementById("modalDescription").textContent = car.description;
    document.getElementById("modalSpecs").innerHTML = Object.entries(car.specs).map(([label, value]) => `
        <div class="spec"><span>${label}</span><strong>${value}</strong></div>
    `).join("");
    document.getElementById("modalInterior").innerHTML = car.interior.map((item) => `<li>${item}</li>`).join("");
    activeGallery = { car, index: 0 };
    updateGallery();

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    activeModalScene?.destroy();
    activeModalScene = createCarScene(preview, car, { scale: 1.15, cameraZ: 6.4, autoRotate: true });
    scenes.add(activeModalScene);
}

document.getElementById("galleryPrev").addEventListener("click", () => moveGallery(-1));
document.getElementById("galleryNext").addEventListener("click", () => moveGallery(1));

function moveGallery(direction) {
    if (!activeGallery.car) return;
    const total = activeGallery.car.gallery.length;
    activeGallery.index = (activeGallery.index + direction + total) % total;
    updateGallery();
}

function updateGallery() {
    const image = document.getElementById("modalImage");
    const src = activeGallery.car.gallery[activeGallery.index];
    image.style.opacity = 0;
    setTimeout(() => {
        image.src = src;
        image.alt = `${activeGallery.car.name} gallery image ${activeGallery.index + 1}`;
        image.onerror = () => {
            image.onerror = null;
            image.src = imageFallback;
        };
        image.style.opacity = 1;
    }, 120);
}

document.getElementById("modalClose").addEventListener("click", closeCarModal);
document.getElementById("carModal").addEventListener("click", (event) => {
    if (event.target.id === "carModal") closeCarModal();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCarModal();
});

function closeCarModal() {
    const modal = document.getElementById("carModal");
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (activeModalScene) {
        scenes.delete(activeModalScene);
        activeModalScene.destroy();
        activeModalScene = null;
    }
}

function initMusicToggle() {
    const button = document.getElementById("musicToggle");

    button.addEventListener("click", async () => {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        if (musicNodes) {
            stopMusic();
            button.classList.remove("active");
            return;
        }

        musicNodes = createAmbientLoop(audioContext);
        button.classList.add("active");
    });
}

function createAmbientLoop(context) {
    const master = context.createGain();
    const filter = context.createBiquadFilter();
    const delay = context.createDelay();
    const feedback = context.createGain();
    const oscillators = [55, 82.41, 110].map((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = index === 0 ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        gain.gain.value = index === 0 ? 0.045 : 0.018;
        oscillator.connect(gain).connect(filter);
        oscillator.start();
        return oscillator;
    });

    filter.type = "lowpass";
    filter.frequency.value = 720;
    delay.delayTime.value = 0.34;
    feedback.gain.value = 0.22;
    master.gain.value = 0.52;

    filter.connect(master).connect(context.destination);
    filter.connect(delay).connect(feedback).connect(delay).connect(master);

    return { oscillators, master };
}

function stopMusic() {
    musicNodes.oscillators.forEach((oscillator) => oscillator.stop());
    musicNodes.master.disconnect();
    musicNodes = null;
}

function initContactForm() {
    document.getElementById("contactForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const button = event.currentTarget.querySelector("button");
        const original = button.textContent;
        button.textContent = "Request Sent";
        setTimeout(() => {
            button.textContent = original;
            event.currentTarget.reset();
        }, 1800);
    });
}

function initCursorGlow() {
    const cursor = document.getElementById("cursorGlow");
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    window.addEventListener("pointermove", (event) => {
        cursor.style.opacity = 1;
        cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
    }, { passive: true });

    document.addEventListener("pointerover", (event) => {
        if (event.target.closest("a, button, input, select, textarea, .car-card")) {
            cursor.classList.add("active");
        }
    });

    document.addEventListener("pointerout", (event) => {
        if (event.target.closest("a, button, input, select, textarea, .car-card")) {
            cursor.classList.remove("active");
        }
    });
}

function initParticles() {
    const canvas = document.getElementById("particleField");
    const context = canvas.getContext("2d");
    const particles = Array.from({ length: 72 }, () => ({
        x: Math.random(),
        y: Math.random(),
        radius: Math.random() * 1.8 + 0.4,
        speed: Math.random() * 0.00045 + 0.00012
    }));

    function resize() {
        canvas.width = window.innerWidth * Math.min(window.devicePixelRatio, 2);
        canvas.height = window.innerHeight * Math.min(window.devicePixelRatio, 2);
    }

    function draw(time) {
        const width = canvas.width;
        const height = canvas.height;
        context.clearRect(0, 0, width, height);
        particles.forEach((particle) => {
            particle.y = (particle.y + particle.speed) % 1;
            const x = particle.x * width + Math.sin(time * 0.00025 + particle.y * 8) * 18;
            const y = particle.y * height;
            const gradient = context.createRadialGradient(x, y, 0, x, y, particle.radius * 8);
            gradient.addColorStop(0, "rgba(37,216,255,0.48)");
            gradient.addColorStop(1, "rgba(37,216,255,0)");
            context.fillStyle = gradient;
            context.beginPath();
            context.arc(x, y, particle.radius * 8, 0, Math.PI * 2);
            context.fill();
        });
        requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    requestAnimationFrame(draw);
}
