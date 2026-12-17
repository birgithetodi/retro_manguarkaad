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