const cars = [
    { id: "bmw-330i", make: "BMW", model: "3 Series", trim: "330i Sport · Automatic", year: 2023, price: 34900, mileage: "18,240 mi", fuel: "Petrol", body: "Sedan", badge: "Editor's pick", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80", description: "A composed, comfortable saloon with a confident drive and a thoughtfully finished cabin." },
    { id: "audi-q5", make: "Audi", model: "Q5", trim: "40 TDI quattro · S line", year: 2022, price: 38950, mileage: "22,610 mi", fuel: "Diesel", body: "SUV", badge: "Popular choice", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80", description: "A versatile premium SUV with all-wheel drive, generous space, and an easygoing ride." },
    { id: "tesla-model-3", make: "Tesla", model: "Model 3", trim: "Long Range · Dual Motor", year: 2023, price: 36900, mileage: "14,820 mi", fuel: "Electric", body: "Sedan", badge: "Electric", image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80", description: "An all-electric saloon with a quiet cabin, quick response, and useful everyday range." },
    { id: "mercedes-c-class", make: "Mercedes-Benz", model: "C-Class", trim: "C 300 AMG Line · Automatic", year: 2022, price: 36450, mileage: "20,100 mi", fuel: "Petrol", body: "Sedan", badge: "Just arrived", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80", description: "A refined saloon with a calm ride, modern technology, and a beautifully considered interior." },
    { id: "volvo-xc60", make: "Volvo", model: "XC60", trim: "B5 Momentum · Mild hybrid", year: 2022, price: 40200, mileage: "24,350 mi", fuel: "Hybrid", body: "SUV", badge: "Room to roam", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80", description: "A comfortable, spacious SUV designed for long drives, busy weeks, and weekend plans." },
    { id: "porsche-macan", make: "Porsche", model: "Macan", trim: "2.0T · PDK", year: 2021, price: 45900, mileage: "27,600 mi", fuel: "Petrol", body: "SUV", badge: "Driver's choice", image: "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=900&q=80", description: "A compact luxury SUV that brings engaging handling to a practical everyday shape." },
    { id: "lexus-nx", make: "Lexus", model: "NX", trim: "350h Premium · Self-charging hybrid", year: 2023, price: 42900, mileage: "12,430 mi", fuel: "Hybrid", body: "SUV", badge: "Low mileage", image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=900&q=80", description: "A well-equipped hybrid SUV with a smooth ride and a reassuringly quiet cabin." },
    { id: "jaguar-f-type", make: "Jaguar", model: "F-Type", trim: "P300 Coupe · Automatic", year: 2021, price: 43900, mileage: "19,750 mi", fuel: "Petrol", body: "Coupe", badge: "Weekend edition", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80", description: "A striking two-seat coupe for drivers looking for a little more occasion in every journey." },
    { id: "range-rover-evoque", make: "Land Rover", model: "Range Rover Evoque", trim: "P250 R-Dynamic SE · Automatic", year: 2023, price: 47900, mileage: "11,680 mi", fuel: "Petrol", body: "SUV", badge: "Premium SUV", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80", description: "A stylish compact luxury SUV with confident road manners and a beautifully detailed cabin." },
    { id: "honda-cr-v", make: "Honda", model: "CR-V", trim: "Hybrid Sport · AWD", year: 2024, price: 32900, mileage: "8,420 mi", fuel: "Hybrid", body: "SUV", badge: "New arrival", image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=900&q=80", description: "A practical hybrid SUV offering generous cargo space, easy controls, and relaxed efficiency." },
    { id: "ford-mustang", make: "Ford", model: "Mustang", trim: "GT Fastback · 5.0L V8", year: 2022, price: 42100, mileage: "16,900 mi", fuel: "Petrol", body: "Coupe", badge: "Performance", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80", description: "An iconic V8 coupe with muscular styling, responsive handling, and plenty of character." },
    { id: "toyota-rav4", make: "Toyota", model: "RAV4", trim: "Hybrid XSE · AWD", year: 2023, price: 34750, mileage: "15,230 mi", fuel: "Hybrid", body: "SUV", badge: "Family favourite", image: "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=900&q=80", description: "A dependable all-wheel-drive hybrid SUV suited to daily commuting and family adventures." },
    { id: "audi-a6", make: "Audi", model: "A6", trim: "45 TFSI quattro · S line", year: 2022, price: 39900, mileage: "21,540 mi", fuel: "Petrol", body: "Sedan", badge: "Executive choice", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80", description: "A polished executive saloon combining quattro confidence with long-distance comfort." },
    { id: "hyundai-ioniq-5", make: "Hyundai", model: "IONIQ 5", trim: "Long Range · Rear-wheel drive", year: 2024, price: 37900, mileage: "6,780 mi", fuel: "Electric", body: "SUV", badge: "Electric", image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80", description: "A futuristic electric SUV with rapid charging, a roomy interior, and a quiet, smooth drive." },
    { id: "volkswagen-golf", make: "Volkswagen", model: "Golf", trim: "GTI · DSG", year: 2023, price: 31500, mileage: "13,460 mi", fuel: "Petrol", body: "Hatchback", badge: "Hot hatch", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80", description: "An engaging everyday hatchback with responsive performance and versatile practicality." }
];

const elements = {
    grid: document.querySelector("#vehicle-grid"),
    search: document.querySelector("#search"),
    make: document.querySelector("#make-filter"),
    body: document.querySelector("#body-filter"),
    sort: document.querySelector("#sort-filter"),
    filters: document.querySelector("#filters"),
    results: document.querySelector("#results-count"),
    savedCount: document.querySelector("#saved-count"),
    savedLabel: document.querySelector("#saved-label"),
    dialog: document.querySelector("#vehicle-dialog"),
    dialogContent: document.querySelector("#dialog-content"),
    toast: document.querySelector("#toast"),
    deposit: document.querySelector("#deposit-range"),
    depositValue: document.querySelector("#deposit-value"),
    term: document.querySelector("#term-select"),
    carName: document.querySelector("#calculator-car"),
    vehiclePrice: document.querySelector("#vehicle-price"),
    monthly: document.querySelector("#monthly-payment"),
    menuToggle: document.querySelector(".menu-toggle"),
    navLinks: document.querySelector("#primary-links")
};

const savedCars = new Set();
const annualRate = 0.079;
let savedOnly = false;
let selectedCar = cars[0];
let toastTimer;

const money = (amount) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
}).format(amount);

function monthlyPayment(price, depositPercent, months) {
    const principal = price * (1 - depositPercent / 100);
    const monthlyRate = annualRate / 12;
    if (principal <= 0) return 0;
    return principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
}

function estimateFor(car) {
    return money(monthlyPayment(car.price, 20, 60));
}

function populateMakes() {
    const makes = [...new Set(cars.map((car) => car.make))].sort();
    elements.make.insertAdjacentHTML("beforeend", makes.map((make) =>
        `<option value="${make}">${make}</option>`
    ).join(""));
}

function getVisibleCars() {
    const query = elements.search.value.trim().toLowerCase();
    const make = elements.make.value;
    const body = elements.body.value;
    const sort = elements.sort.value;

    const visible = cars.filter((car) => {
        const matchesQuery = !query || `${car.make} ${car.model} ${car.trim}`.toLowerCase().includes(query);
        const matchesMake = !make || car.make === make;
        const matchesBody = !body || car.body === body || car.fuel === body;
        const matchesSaved = !savedOnly || savedCars.has(car.id);
        return matchesQuery && matchesMake && matchesBody && matchesSaved;
    });

    if (sort === "price-low") visible.sort((a, b) => a.price - b.price);
    if (sort === "price-high") visible.sort((a, b) => b.price - a.price);
    if (sort === "year-new") visible.sort((a, b) => b.year - a.year || a.price - b.price);
    return visible;
}

function cardMarkup(car) {
    const isSaved = savedCars.has(car.id);
    return `
        <article class="vehicle-card">
            <div class="vehicle-photo">
                <img src="${car.image}" alt="${car.year} ${car.make} ${car.model}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80';">
                <span class="vehicle-badge">${car.badge}</span>
                <button class="favorite-button" type="button" data-action="favorite" data-id="${car.id}" aria-label="${isSaved ? "Remove" : "Save"} ${car.make} ${car.model}" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
            </div>
            <div class="vehicle-info">
                <div class="vehicle-topline"><h3>${car.make} ${car.model}</h3><span class="vehicle-year">${car.year}</span></div>
                <p class="vehicle-trim">${car.trim}</p>
                <div class="vehicle-specs">
                    <span><i class="spec-dot"></i>${car.mileage}</span>
                    <span><i class="spec-dot"></i>${car.fuel}</span>
                    <span><i class="spec-dot"></i>${car.body}</span>
                </div>
                <div class="vehicle-price-row">
                    <div class="vehicle-price"><strong>${money(car.price)}</strong><span>Vehicle price</span></div>
                    <div class="vehicle-monthly">Est. from<br><strong>${estimateFor(car)}/mo</strong></div>
                </div>
                <div class="card-actions">
                    <button class="card-button" type="button" data-action="details" data-id="${car.id}">View details</button>
                    <button class="card-button card-button-primary" type="button" data-action="finance" data-id="${car.id}">Estimate finance</button>
                </div>
            </div>
        </article>`;
}

function renderCars() {
    const visible = getVisibleCars();
    elements.grid.innerHTML = visible.length
        ? visible.map(cardMarkup).join("")
        : `<div class="empty-state"><h3>No cars found just yet.</h3><p>Try changing your search or clearing the filters.</p><button class="card-button" type="button" data-action="clear-filters">Clear filters</button></div>`;
    elements.results.textContent = `${visible.length} ${visible.length === 1 ? "car" : "cars"} to explore`;
    elements.savedCount.textContent = savedCars.size;
    elements.savedLabel.textContent = savedOnly ? "Show all cars" : "Show saved";
    document.querySelectorAll('[data-action="saved-filter"]').forEach((button) => {
        button.setAttribute("aria-pressed", String(savedOnly));
    });
}

function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2600);
}

function updateCalculator() {
    const depositPercent = Number(elements.deposit.value);
    const months = Number(elements.term.value);
    const depositAmount = selectedCar.price * depositPercent / 100;
    elements.carName.textContent = `${selectedCar.year} ${selectedCar.make} ${selectedCar.model}`;
    elements.vehiclePrice.textContent = money(selectedCar.price);
    elements.depositValue.innerHTML = `${depositPercent}% <small>(${money(depositAmount)})</small>`;
    elements.monthly.innerHTML = `${money(monthlyPayment(selectedCar.price, depositPercent, months))}<small> /mo</small>`;
}

function startFinance(car) {
    selectedCar = car;
    updateCalculator();
    document.querySelector("#finance").scrollIntoView({ behavior: "smooth" });
}

function showDetails(car) {
    elements.dialogContent.innerHTML = `
        <img class="dialog-image" src="${car.image}" alt="${car.year} ${car.make} ${car.model}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80';">
        <div class="dialog-body">
            <span class="dialog-kicker">${car.badge} · ${car.year}</span>
            <div class="dialog-heading"><h2 id="dialog-title">${car.make} ${car.model}</h2><strong>${money(car.price)}</strong></div>
            <p class="dialog-description">${car.description}</p>
            <div class="dialog-specs"><span>${car.trim}</span><span>${car.mileage}</span><span>${car.fuel}</span><span>${car.body}</span></div>
            <div class="dialog-actions">
                <button class="button button-dark" type="button" data-action="dialog-finance" data-id="${car.id}">Estimate finance <span aria-hidden="true">↗</span></button>
                <button class="card-button" type="button" data-action="favorite" data-id="${car.id}" aria-pressed="${savedCars.has(car.id)}">${savedCars.has(car.id) ? "♥ Saved" : "♡ Save this car"}</button>
            </div>
        </div>`;
    elements.dialog.showModal();
}

function clearFilters() {
    elements.filters.reset();
    savedOnly = false;
    renderCars();
}

elements.search.addEventListener("input", renderCars);
elements.make.addEventListener("change", renderCars);
elements.body.addEventListener("change", renderCars);
elements.sort.addEventListener("change", renderCars);
elements.filters.addEventListener("reset", () => window.setTimeout(renderCars));
elements.deposit.addEventListener("input", updateCalculator);
elements.term.addEventListener("change", updateCalculator);

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const control = event.target.closest("[data-action]");
    if (!control) return;

    const action = control.dataset.action;
    if (action === "close-dialog") {
        elements.dialog.close();
        return;
    }
    if (action === "clear-filters") {
        clearFilters();
        return;
    }
    if (action === "saved-filter") {
        event.preventDefault();
        savedOnly = !savedOnly;
        renderCars();
        document.querySelector("#inventory").scrollIntoView({ behavior: "smooth" });
        return;
    }

    const car = cars.find((item) => item.id === control.dataset.id);
    if (!car) return;

    if (action === "favorite") {
        if (savedCars.has(car.id)) {
            savedCars.delete(car.id);
            showToast(`${car.make} ${car.model} removed from saved cars.`);
        } else {
            savedCars.add(car.id);
            showToast(`${car.make} ${car.model} saved for later.`);
        }
        renderCars();
        if (elements.dialog.open) showDetails(car);
    }
    if (action === "details") showDetails(car);
    if (action === "finance" || action === "dialog-finance") {
        if (elements.dialog.open) elements.dialog.close();
        startFinance(car);
    }
});

elements.dialog.addEventListener("click", (event) => {
    if (event.target === elements.dialog) elements.dialog.close();
});

if (elements.menuToggle && elements.navLinks) {
    const closeMenu = () => {
        elements.menuToggle.setAttribute("aria-expanded", "false");
        elements.menuToggle.setAttribute("aria-label", "Open navigation");
        elements.navLinks.classList.remove("is-open");
    };

    elements.menuToggle.addEventListener("click", () => {
        const isOpen = elements.menuToggle.getAttribute("aria-expanded") === "true";
        elements.menuToggle.setAttribute("aria-expanded", String(!isOpen));
        elements.menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        elements.navLinks.classList.toggle("is-open", !isOpen);
    });
    elements.navLinks.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });
}

populateMakes();
updateCalculator();
renderCars();
