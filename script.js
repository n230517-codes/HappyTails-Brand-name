// HappyTails JavaScript


// 1. Welcome Message

alert("Welcome to HappyTails! 🐾");


// 2. Time Based Greeting

let currentHour = new Date().getHours();

let greeting = document.getElementById("greeting");

if (currentHour < 12) {
    greeting.textContent = "Good Morning! Start your day with happy paws.";
}
else if (currentHour < 17) {
    greeting.textContent = "Good Afternoon! Give your pets some love.";
}
else {
    greeting.textContent = "Good Evening! Make your pets feel special.";
}


// 3. Footer Current Year

document.getElementById("year").textContent =
    new Date().getFullYear();


// 4. Product Array

let products = [

    {
        name: "Premium Dog Food",
        description: "Nutritious food for happy and active dogs.",
        price: 499,
        image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500"
    },

    {
        name: "Cat Food Pack",
        description: "Tasty food for your lovely cats.",
        price: 299,
        image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500"
    },

    {
        name: "Pet Toy Set",
        description: "Fun and colourful toys for playful pets.",
        price: 199,
        image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500"
    },

    {
        name: "Comfort Pet Bed",
        description: "A soft and comfortable bed for your pets.",
        price: 699,
        image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500"
    },

    {
        name: "Pet Collar",
        description: "Stylish and comfortable collars for pets.",
        price: 149,
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500"
    },

    {
        name: "Grooming Kit",
        description: "Essential grooming accessories for pets.",
        price: 349,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500"
    }

];


// 5. Display Products Using Loop

let productList = document.getElementById("productList");

products.forEach(function(product, index) {

    let card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <div class="price">₹${product.price}</div>

        <button class="btn add-btn" data-index="${index}">
            Add to Cart
        </button>
    `;

    productList.appendChild(card);

});


// 6. Add To Cart Feature

let cartCount = 0;

let cartDisplay = document.getElementById("cartCount");

let cartMessage = document.getElementById("cartMessage");

productList.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-btn")) {

        let index = Number(event.target.dataset.index);

        let selectedProduct = products[index];

        cartCount++;

        cartDisplay.textContent = "Cart (" + cartCount + ")";

        cartMessage.textContent =
            selectedProduct.name + " added to your cart! 🐾";

    }

});


// 7. Dark and Light Theme

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    }
    else {
        themeBtn.textContent = "🌙";
    }

});


// 8. Contact Form Validation

let contactForm = document.getElementById("contactForm");

let formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {

        formMessage.textContent =
            "Please enter a name with at least 3 characters.";

        formMessage.style.color = "red";

    }

    else if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "red";

    }

    else if (message.length < 10) {

        formMessage.textContent =
            "Message must contain at least 10 characters.";

        formMessage.style.color = "red";

    }

    else {

        formMessage.textContent =
            "Thank you, " + name + "! Your enquiry is received.";

        formMessage.style.color = "green";

        contactForm.reset();

    }

});


// 9. Back To Top Button

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 10. Confirm Before Opening External Links

let externalLinks = document.querySelectorAll(".external-link");

externalLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        let choice = confirm(
            "Do you want to visit " + link.textContent + "?"
        );

        if (choice) {
            window.open(link.href, "_blank", "noopener,noreferrer");
        }

    });

});


// HappyTails Website Completed!