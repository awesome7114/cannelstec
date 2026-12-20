const navigationToggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#primary-navigation");

function setNavigationOpen(isOpen) {
    navigationToggle.setAttribute("aria-expanded", String(isOpen));
    navigationToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    navigation.classList.toggle("is-open", isOpen);
}

navigationToggle.addEventListener("click", () => {
    setNavigationOpen(navigationToggle.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        setNavigationOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setNavigationOpen(false);
    }
});

document.addEventListener("click", (event) => {
    if (!navigation.contains(event.target) && !navigationToggle.contains(event.target)) {
        setNavigationOpen(false);
    }
});
