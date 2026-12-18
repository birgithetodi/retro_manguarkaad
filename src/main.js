// MOBIILIMENÜÜ

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Sulge menüü" : "Ava menüü"
        );
    });
}


// MÄNGUDE FILTREERIMINE

const filterButtons = document.querySelectorAll(".filter-button");
const gameCards = document.querySelectorAll(".games-page .game-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        gameCards.forEach(card => {
            const category = card.dataset.category;

            if (selectedFilter === "all" || selectedFilter === category) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }
        });
    });
});

const bookingGroups = document.querySelectorAll(
    ".time-options, .player-options, .ticket-options"
);

bookingGroups.forEach(group => {
    const buttons = group.querySelectorAll("button");

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            buttons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");
            if (group.classList.contains("time-options")) {
                document.querySelector("#summary-time").textContent =
                    button.textContent.trim();
            }
            // BRONEERINGU KUUPÄEVA UUENDAMINE

            const bookingDate = document.querySelector("#booking-date");
            const summaryDate = document.querySelector("#summary-date");

            if (bookingDate && summaryDate) {
                bookingDate.addEventListener("change", () => {
                    summaryDate.textContent = bookingDate.value
                        ? bookingDate.value.split("-").reverse().join(".")
                        : "Valimata";
                });
            }
            if (group.classList.contains("ticket-options")) {
                document.querySelector("#summary-ticket").textContent =
                    button.textContent.trim();
            }
            if (group.classList.contains("player-options")) {
                document.querySelector("#summary-players").textContent =
                    button.textContent.trim();
            }
        });
    });
});

// BRONEERINGU KINNITAMINE

const confirmButton = document.querySelector(".confirm-button");

if (confirmButton) {
    confirmButton.addEventListener("click", () => {
        alert("Nupp töötab!");
    });
}

// KONTAKTIVORM

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // Siia tuleb kinnitusteade
    });
}