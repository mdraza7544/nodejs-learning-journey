const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("show");

        const isOpen = navMenu.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (navMenu) {
            navMenu.classList.remove("show");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
});

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const successMessage = document.getElementById("formSuccess");

    function showError(input, message) {
        input.classList.add("error");

        const errorMessage = input.parentElement.querySelector(".error-message");
        errorMessage.textContent = message;
    }

    function clearError(input) {
        input.classList.remove("error");

        const errorMessage = input.parentElement.querySelector(".error-message");
        errorMessage.textContent = "";
    }

    function isValidEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        let isValid = true;
        successMessage.textContent = "";

        if (nameInput.value.trim() === "") {
            showError(nameInput, "Please enter your name.");
            isValid = false;
        } else {
            clearError(nameInput);
        }

        if (emailInput.value.trim() === "") {
            showError(emailInput, "Please enter your email address.");
            isValid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, "Please enter a valid email address.");
            isValid = false;
        } else {
            clearError(emailInput);
        }

        if (subjectInput.value.trim() === "") {
            showError(subjectInput, "Please enter a subject.");
            isValid = false;
        } else {
            clearError(subjectInput);
        }

        if (messageInput.value.trim() === "") {
            showError(messageInput, "Please enter your message.");
            isValid = false;
        } else if (messageInput.value.trim().length < 10) {
            showError(
                messageInput,
                "Your message should contain at least 10 characters."
            );
            isValid = false;
        } else {
            clearError(messageInput);
        }

        if (isValid) {
            successMessage.textContent =
                "Thank you! Your message has been successfully validated.";

            contactForm.reset();
        }
    });

    const formInputs = [
        nameInput,
        emailInput,
        subjectInput,
        messageInput
    ];

    formInputs.forEach((input) => {
        input.addEventListener("input", () => {
            clearError(input);
            successMessage.textContent = "";
        });
    });
}
