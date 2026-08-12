document.addEventListener("DOMContentLoaded", () => {
    initializeNavigation();
    initializeWhatsAppButtons();
    initializeYear();
});


function initializeNavigation() {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (!menuButton || !navigation) {
        return;
    }

    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");

        const expanded =
            navigation.classList.contains("open");

        menuButton.setAttribute(
            "aria-expanded",
            expanded.toString()
        );
    });
}


function createWhatsAppUrl(messageType = "general") {
    const message =
        MEDIGEST_CONFIG.WHATSAPP_MESSAGES[messageType] ||
        MEDIGEST_CONFIG.WHATSAPP_MESSAGES.general;

    return (
        `https://wa.me/${MEDIGEST_CONFIG.WHATSAPP_NUMBER}` +
        `?text=${encodeURIComponent(message)}`
    );
}


function initializeWhatsAppButtons() {
    const buttons =
        document.querySelectorAll("[data-whatsapp]");

    buttons.forEach((button) => {
        const type =
            button.dataset.whatsapp || "general";

        button.href = createWhatsAppUrl(type);

        button.target = "_blank";
        button.rel = "noopener noreferrer";
    });
}


function initializeYear() {
    document
        .querySelectorAll("[data-current-year]")
        .forEach((element) => {
            element.textContent =
                new Date().getFullYear();
        });
}
