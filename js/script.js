
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".header");
    const navigation = document.querySelector(".navigation");

    if (!header || !navigation) {
        return;
    }

    // Создаём кнопку мобильного меню
    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.type = "button";
    menuButton.setAttribute("aria-label", "Открыть меню");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", "main-navigation");

    menuButton.innerHTML = `
        <span></span>
        <span></span>
    `;

    // Добавляем кнопку в шапку
    header.insertBefore(menuButton, navigation);

    // Открытие и закрытие меню
    function closeMenu() {
        navigation.classList.remove("is-open");
        menuButton.classList.remove("is-active");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Открыть меню");
    }

    function toggleMenu() {
        const isOpen = navigation.classList.toggle("is-open");

        menuButton.classList.toggle("is-active", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Закрыть меню" : "Открыть меню"
        );
    }

    menuButton.addEventListener("click", toggleMenu);

    // Закрываем меню после перехода по ссылке
    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Закрываем меню при клике вне навигации
    document.addEventListener("click", (event) => {
        const clickedInsideMenu =
            navigation.contains(event.target) ||
            menuButton.contains(event.target);

        if (!clickedInsideMenu) {
            closeMenu();
        }
    });

    // При переходе на широкий экран закрываем меню
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    // Закрываем меню клавишей Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
});
