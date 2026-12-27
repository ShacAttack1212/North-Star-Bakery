
// North Star Bakery Favorites Feature

// Array containing available bakery products
const bakeryProducts = [
    "Signature Loaf",
    "Country Sourdough",
    "Butter Croissants",
    "Cinnamon Rolls",
    "Chocolate Muffins"
];

// Array storing the customer's favorite products
let favoriteProducts = JSON.parse(
    localStorage.getItem("bakeryFavorites")
) || [];

// Function to display the favorites list
function displayFavorites() {
    const favoritesList = document.getElementById("favorites-list");
    const message = document.getElementById("favorites-message");

    if (!favoritesList) return;

    favoritesList.innerHTML = "";

    if (favoriteProducts.length === 0) {
        favoritesList.innerHTML =
            "<li>You haven't selected any favorites yet.</li>";
        message.textContent = "";
        return;
    }

    favoriteProducts.forEach(function(product) {
        const listItem = document.createElement("li");
        listItem.textContent = product + " ";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", function() {
            removeFavorite(product);
        });

        listItem.appendChild(removeButton);
        favoritesList.appendChild(listItem);
    });

    message.textContent = "Your favorites have been saved!";
}

// Function to add or remove a favorite
function toggleFavorite(product) {
    if (!bakeryProducts.includes(product)) return;

    if (favoriteProducts.includes(product)) {
        removeFavorite(product);
        return;
    }

    favoriteProducts.push(product);
    saveFavorites();
    displayFavorites();
}

// Function to remove a favorite
function removeFavorite(product) {
    favoriteProducts = favoriteProducts.filter(function(item) {
        return item !== product;
    });

    saveFavorites();
    displayFavorites();
}

// Function to save favorites in browser storage
function saveFavorites() {
    localStorage.setItem(
        "bakeryFavorites",
        JSON.stringify(favoriteProducts)
    );
}

// Connect the favorite buttons to JavaScript
document.querySelectorAll(".favorite-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        const product = button.dataset.product;
        toggleFavorite(product);
    });
});

// Load saved favorites when the page opens
displayFavorites();

// North Star Bakery Contact Form Validation

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Get form fields
        const name = document.getElementById("customer-name");
        const email = document.getElementById("email");
        const date = document.getElementById("pickup-date");
        const type = document.getElementById("request-type");
        const details = document.getElementById("item-details");

        // Get error message areas
        const nameError = document.getElementById("name-error");
        const emailError = document.getElementById("email-error");
        const dateError = document.getElementById("date-error");
        const typeError = document.getElementById("type-error");
        const detailsError = document.getElementById("details-error");
        const formMessage = document.getElementById("form-message");

        // Clear previous messages
        nameError.textContent = "";
        emailError.textContent = "";
        dateError.textContent = "";
        typeError.textContent = "";
        detailsError.textContent = "";
        formMessage.textContent = "";

        let isValid = true;

        // Check name
        if (name.value.trim().length < 2) {
            nameError.textContent = "Please enter at least 2 characters.";
            isValid = false;
        }

        // Check email
        if (!email.validity.valid || email.value.trim() === "") {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Check pickup date
        if (date.value === "") {
            dateError.textContent = "Please select a pickup date.";
            isValid = false;
        }

        // Check request type
        if (type.value === "") {
            typeError.textContent = "Please select a request type.";
            isValid = false;
        }

        // Check request details
        if (details.value.trim().length < 5) {
            detailsError.textContent = "Please enter at least 5 characters.";
            isValid = false;
        }

        // Stop submission if information is invalid
        if (!isValid) {
            formMessage.textContent = "Please correct the errors above.";
            formMessage.style.color = "red";
            return;
        }

        // Display confirmation for valid information
        formMessage.textContent = "Your form passed validation!";
        formMessage.style.color = "green";
    });
}
