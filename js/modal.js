// js/modal.js

const modal = document.getElementById("application-modal");
const companyInput = document.getElementById("company-name");


// Open the modal
export function openModal() {
    if (!modal) {
        return;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    companyInput.focus();
}


// Close the modal
export function closeModal() {
    if (!modal) {
        return;
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
}