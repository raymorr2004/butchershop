document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.querySelector(".nav-toggle");
    const navigation = document.querySelector("#primary-navigation");

    if (!toggle || !navigation) {
        return;
    }

    const desktop = window.matchMedia("(min-width: 1024px)");

    function setMenu(open) {

        toggle.setAttribute("aria-expanded", String(open));

        toggle.setAttribute(
            "aria-label",
            open ? "Close navigation" : "Open navigation"
        );

        navigation.hidden = !open && !desktop.matches;
    }

    function syncNavigation() {

        toggle.hidden = desktop.matches;

        setMenu(false);
    }

    toggle.addEventListener("click", () => {

        const isOpen =
            toggle.getAttribute("aria-expanded") === "true";

        setMenu(!isOpen);
    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            if (!desktop.matches) {
                setMenu(false);
            }
        });
    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            toggle.getAttribute("aria-expanded") === "true"
        ) {
            setMenu(false);
            toggle.focus();
        }
    });

    desktop.addEventListener("change", syncNavigation);

    syncNavigation();

});