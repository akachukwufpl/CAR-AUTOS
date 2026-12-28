
// ==========================================
// CAR AUTOS - COMPLETE WEBSITE JAVASCRIPT
// ==========================================

// WhatsApp contact
const whatsappNumber = "2349168441489";

// ==========================================
// 1. VEHICLE INVENTORY
// ==========================================

// These are sample listings. Prices are left blank
// until actual USD selling prices are confirmed.

const cars = [
    { name: "Mercedes-Benz C300", brand: "Mercedes-Benz", year: 2022, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900" },
    { name: "BMW 5 Series", brand: "BMW", year: 2021, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900" },
    { name: "BMW X5", brand: "BMW", year: 2022, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900" },
    { name: "BMW 3 Series", brand: "BMW", year: 2020, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=900" },
    { name: "BMW X6", brand: "BMW", year: 2023, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?w=900" },
    { name: "Toyota Camry", brand: "Toyota", year: 2022, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=900" },
    { name: "Toyota Corolla", brand: "Toyota", year: 2021, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=900" },
    { name: "Toyota Highlander", brand: "Toyota", year: 2023, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900" },
    { name: "Toyota Land Cruiser", brand: "Toyota", year: 2022, price: null, transmission: "Automatic", fuel: "Diesel", image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=900" },
    { name: "Lexus RX 350", brand: "Lexus", year: 2021, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900" },
    { name: "Lexus LX 570", brand: "Lexus", year: 2022, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=900" },
    { name: "Lexus ES 350", brand: "Lexus", year: 2020, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=900" },
    { name: "Lexus NX 300", brand: "Lexus", year: 2022, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=900" },
    { name: "Porsche 911", brand: "Porsche", year: 2022, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900" },
    { name: "Porsche Cayenne", brand: "Porsche", year: 2021, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?w=900" },
    { name: "Range Rover Sport", brand: "Land Rover", year: 2023, price: null, transmission: "Automatic", fuel: "Petrol", image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=900" },
];

// ==========================================
// 2. HTML ELEMENTS
// ==========================================

const carsGrid = document.getElementById("carsGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const priceSort = document.getElementById("priceSort");
const noResults = document.getElementById("noResults");

const carModal = document.getElementById("carModal");
const modalContent = document.getElementById("modalContent");

// ==========================================
// 3. PRICE FORMAT
// ==========================================

function formatPrice(price) {
    if (price === null || price === undefined || price === "") {
        return "Contact for price";
    }

    return "$" + Number(price).toLocaleString("en-US");
}

// ==========================================
// 4. DISPLAY VEHICLES
// ==========================================

function displayCars(vehicleList) {

    if (!carsGrid) return;

    carsGrid.innerHTML = "";

    if (vehicleList.length === 0) {
        if (noResults) noResults.style.display = "block";
        return;
    }

    if (noResults) noResults.style.display = "none";

    vehicleList.forEach((car) => {

        const carIndex = cars.indexOf(car);

        const card = document.createElement("div");
        card.className = "car-card";

        card.innerHTML = `
            <img
                src="${car.image}"
                alt="${car.name}"
                class="vehicle-image"
            >

            <div class="car-info">
                <h3>${car.name}</h3>

                <p>Year: ${car.year}</p>
                <p>Transmission: ${car.transmission}</p>
                <p>Fuel: ${car.fuel}</p>

                <h3 class="car-price">
                    ${formatPrice(car.price)}
                </h3>

                <button class="details-btn" type="button">
                    View Details
                </button>

                <a
                    class="whatsapp-btn"
                    href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello CAR AUTOS, I am interested in " + car.name)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Enquire on WhatsApp
                </a>
            </div>
        `;

        const image = card.querySelector(".vehicle-image");

        image.onerror = function () {
            this.style.display = "none";
        };

        card.querySelector(".details-btn").addEventListener("click", () => {
            showDetails(carIndex);
        });

        carsGrid.appendChild(card);
    });
}

// ==========================================
// 5. SEARCH, BRAND FILTER AND SORTING
// ==========================================

function filterCars() {

    const searchTerm = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedBrand = brandFilter
        ? brandFilter.value
        : "all";

    let filteredCars = cars.filter((car) => {

        const matchesSearch =
            car.name.toLowerCase().includes(searchTerm) ||
            car.brand.toLowerCase().includes(searchTerm);

        const matchesBrand =
            selectedBrand === "all" ||
            car.brand === selectedBrand;

        return matchesSearch && matchesBrand;
    });

    if (priceSort) {

        if (priceSort.value === "low") {
            filteredCars.sort((a, b) =>
                (a.price ?? Infinity) - (b.price ?? Infinity)
            );
        }

        if (priceSort.value === "high") {
            filteredCars.sort((a, b) =>
                (b.price ?? -Infinity) - (a.price ?? -Infinity)
            );
        }
    }

    displayCars(filteredCars);
}

if (searchInput) {
    searchInput.addEventListener("input", filterCars);
}

if (brandFilter) {
    brandFilter.addEventListener("change", filterCars);
}

if (priceSort) {
    priceSort.addEventListener("change", filterCars);
}

// ==========================================
// 6. VIEW DETAILS
// ==========================================

function showDetails(index) {

    const car = cars[index];

    if (!car || !carModal || !modalContent) return;

    modalContent.innerHTML = `
        <h2>${car.name}</h2>

        <img
            src="${car.image}"
            alt="${car.name}"
            style="width:100%; max-height:300px; object-fit:cover;"
        >

        <p><strong>Brand:</strong> ${car.brand}</p>
        <p><strong>Year:</strong> ${car.year}</p>
        <p><strong>Price:</strong> ${formatPrice(car.price)}</p>
        <p><strong>Transmission:</strong> ${car.transmission}</p>
        <p><strong>Fuel:</strong> ${car.fuel}</p>

        <a
            href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello CAR AUTOS, I want to enquire about the " + car.name)}"
            target="_blank"
            rel="noopener noreferrer"
            class="whatsapp-btn"
        >
            Enquire About This Car
        </a>
    `;

    carModal.style.display = "flex";
}

// ==========================================
// 7. CLOSE VEHICLE DETAILS
// ==========================================

function closeCarModal() {
    if (carModal) {
        carModal.style.display = "none";
    }
}

if (carModal) {
    carModal.addEventListener("click", function(event) {
        if (event.target === carModal) {
            closeCarModal();
        }
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeCarModal();
    }
});

// ==========================================
// 8. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", function() {
            navLinks.classList.remove("active");
        });
    });
}

// ==========================================
// 9. CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const formData = new FormData(contactForm);

        const name = formData.get("name") || "";
        const email = formData.get("email") || "";
        const message = formData.get("message") || "";

        const whatsappMessage =
            "Hello CAR AUTOS.%0A" +
            "Name: " + encodeURIComponent(name) + "%0A" +
            "Email: " + encodeURIComponent(email) + "%0A" +
            "Message: " + encodeURIComponent(message);

        window.open(
            "https://wa.me/" + whatsappNumber + "?text=" + whatsappMessage,
            "_blank"
        );

        contactForm.reset();
    });
}

// ==========================================
// 10. FOOTER YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// 11. FLOATING WHATSAPP
// ==========================================

// The floating WhatsApp button is an HTML link.
// Its HTML should point to this WhatsApp number.
// No extra JavaScript is required.

// ==========================================
// 12. LOAD ALL VEHICLES ON FIRST VISIT
// ==========================================

displayCars(cars);
