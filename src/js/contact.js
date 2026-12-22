document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#contact-form");
    const category = document.querySelector("#inquiry-category");
    const message = document.querySelector("#message");
    const characterCount = document.querySelector("#message-count");


    /* ==================================================
       AUTOMATIC INQUIRY SELECTION
       ================================================== */

    if (category) {

        const parameters = new URLSearchParams(
            window.location.search
        );

        const requestedCategory =
            parameters.get("service") ||
            parameters.get("topic");

        if (requestedCategory) {

            const validOption = Array.from(
                category.options
            ).some(option => {

                return (
                    option.value === requestedCategory &&
                    !option.disabled
                );

            });

            if (validOption) {
                category.value = requestedCategory;
            }

        }

    }


    /* ==================================================
       MESSAGE CHARACTER COUNTER
       ================================================== */

    if (message && characterCount) {

        const maximumLength = message.maxLength;

        function updateCharacterCount() {

            const currentLength = message.value.length;

            characterCount.textContent =
                `${currentLength} / ${maximumLength}`;

            characterCount.classList.toggle(
                "at-limit",
                currentLength >= maximumLength
            );

        }

        message.addEventListener(
            "input",
            updateCharacterCount
        );

        updateCharacterCount();

    }


    /* ==================================================
       TEMPORARY SUBMISSION PROTECTION
       ================================================== */

    if (form) {

        form.addEventListener("submit", event => {

            event.preventDefault();

        });

    }

});