
// =====================================
// SAHULAT HOME SERVICES
// JAVASCRIPT FUNCTIONALITY
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });


    // 2. SEARCH SERVICES

    window.searchServices = function () {

        const searchInput = document.getElementById("searchInput");
        const searchValue = searchInput.value.trim().toLowerCase();

        const serviceCards = document.querySelectorAll(".service-card");

        if (searchValue === "") {
            alert("Please enter a service name.");
            return;
        }

        let found = false;

        serviceCards.forEach(function (card) {

            const serviceName =
                card.querySelector("h3").textContent.toLowerCase();

            if (serviceName.includes(searchValue)) {
                card.style.display = "block";
                found = true;
            } else {
                card.style.display = "none";
            }

        });

        if (found) {
            document.getElementById("services").scrollIntoView({
                behavior: "smooth"
            });
        } else {
            alert("Service not found. Please try another service.");

            serviceCards.forEach(function (card) {
                card.style.display = "block";
            });
        }
    };


    // 3. SELECT SERVICE

    window.selectService = function (serviceName) {

        const serviceInput =
            document.getElementById("customerService");

        serviceInput.value = serviceName;

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });
    };


    // 4. LOAD PROFESSIONALS FROM JSON

    const providerList =
        document.getElementById("providerList");

    fetch("providers.json")

        .then(function (response) {

            if (!response.ok) {
                throw new Error("Could not load providers.");
            }

            return response.json();
        })

        .then(function (providers) {

            providerList.innerHTML = "";

            providers.forEach(function (provider) {

                const card = document.createElement("div");
                card.className = "provider-card";

                const name = document.createElement("h3");
                name.textContent = provider.name;

                const service = document.createElement("p");
                service.textContent =
                    "Service: " + provider.service;

                const rating = document.createElement("p");
                rating.textContent =
                    "⭐ Rating: " + provider.rating;

                const bookButton =
                    document.createElement("button");

                bookButton.textContent = "Book Now";

                bookButton.addEventListener("click", function () {

                    document.getElementById("customerService").value =
                        provider.service;

                    document.getElementById("booking").scrollIntoView({
                        behavior: "smooth"
                    });
                });

                card.appendChild(name);
                card.appendChild(service);
                card.appendChild(rating);
                card.appendChild(bookButton);

                providerList.appendChild(card);

            });

        })

        .catch(function (error) {

            providerList.textContent =
                "Unable to load professionals.";

            console.error(error);
        });


    // 5. BOOKING FORM

    const bookingForm =
        document.getElementById("bookingForm");

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("customerName").value.trim();

        const phone =
            document.getElementById("customerPhone").value.trim();

        const service =
            document.getElementById("customerService").value.trim();

        const date =
            document.getElementById("bookingDate").value;

        const message =
            document.getElementById("bookingMessage");

        if (!name || !phone || !service || !date) {

            message.textContent =
                "Please complete all booking fields.";

            message.style.color = "#D32F2F";

            return;
        }

        if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {

            message.textContent =
                "Please enter a valid phone number.";

            message.style.color = "#D32F2F";

            return;
        }

        message.textContent =
            "Thank you, " + name +
            "! Your " + service +
            " request has been received for " + date + ".";

        message.style.color = "#087F5B";

        bookingForm.reset();

    });


    // 6. PREVENT PAST BOOKING DATES

    const bookingDate =
        document.getElementById("bookingDate");

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    bookingDate.min = localDate;


    // 7. WEBSITE WELCOME MESSAGE

    console.log(
        "Welcome to Sahulat - Your Home, Our Care!"
    );

});
