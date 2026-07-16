"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const navigationToggles = document.querySelectorAll(
        "[data-navigation-toggle]"
    );

    navigationToggles.forEach((toggle) => {
        const navigationId = toggle.getAttribute("aria-controls");
        const navigation = document.getElementById(navigationId);

        if (!navigation) {
            console.warn(
                `Navigation element with ID "${navigationId}" was not found.`
            );
            return;
        }

        const arrow = toggle.querySelector(
            "[data-navigation-arrow]"
        );

        const setNavigationState = (isOpen) => {
            navigation.classList.toggle(
                "main-navigation--open",
                isOpen
            );

            toggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            if (arrow) {
                arrow.classList.toggle(
                    "main-navigation__arrow--open",
                    isOpen
                );
            }
        };

        toggle.addEventListener("click", () => {
            const isOpen =
                toggle.getAttribute("aria-expanded") === "true";

            setNavigationState(!isOpen);
        });

        navigation.addEventListener("click", (event) => {
            const clickedLink = event.target.closest("a");

            if (!clickedLink) {
                return;
            }

            setNavigationState(false);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key !== "Escape") {
                return;
            }

            setNavigationState(false);
            toggle.focus();
        });

        setNavigationState(false);
    });
});