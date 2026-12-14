// js/main.js
import { state } from "./state.js";
import { render } from "./render.js";

import {
    addApplication,
    updateApplication,
    deleteApplication
} from "./application.js";

import {
    openModal,
    closeModal
} from "./modal.js";


// ========================================
// 1. Get DOM elements
// ========================================

const addApplicationButton = document.getElementById(
    "add-application-button"
);

const modal = document.getElementById(
    "application-modal"
);

const applicationForm = document.getElementById(
    "application-form"
);

const pipeline = document.getElementById("pipeline");

const modalTitle = document.getElementById("modal-title");

const deleteButton = document.getElementById(
    "delete-application-button"
);


// Keep track of the application currently being edited
let editingApplicationId = null;


// Render the initial pipeline
render();


// ========================================
// 2. Form field references
// ========================================

const companyInput = document.getElementById("company-name");
const roleInput = document.getElementById("application-role");
const jobLinkInput = document.getElementById("job-link");
const deadlineInput = document.getElementById("deadline");


// ========================================
// 3. Error message elements
// ========================================

const errorElements = {
    company: document.getElementById("company-error"),
    role: document.getElementById("role-error"),
    jobLink: document.getElementById("job-link-error"),
    deadline: document.getElementById("deadline-error")
};


// ========================================
// 4. Open a fresh application form
// ========================================

function openNewApplicationForm() {
    editingApplicationId = null;

    applicationForm.reset();

    clearAllErrors();

    modalTitle.textContent = "Add Application";

    deleteButton.hidden = true;

    openModal();
}


// ========================================
// 5. Open an existing application
// ========================================

function openEditApplicationForm(application) {
    editingApplicationId = application.id;

    // Fill the form using the application's existing data
    applicationForm.elements.company.value = application.company ?? "";
    applicationForm.elements.role.value = application.role ?? "";

    applicationForm.elements.stage.value = application.stage ?? "applied";
    applicationForm.elements.jobType.value = application.jobType ?? "full-time";

    applicationForm.elements.location.value = application.location ?? "";
    applicationForm.elements.source.value = application.source ?? "Other";
    applicationForm.elements.salary.value = application.salary ?? "";
    applicationForm.elements.jobLink.value = application.jobLink ?? "";

    applicationForm.elements.appliedDate.value = application.appliedDate ?? "";
    applicationForm.elements.deadline.value = application.deadline ?? "";
    applicationForm.elements.followUpDate.value = application.followUpDate ?? "";

    applicationForm.elements.priority.value = application.priority ?? "medium";
    applicationForm.elements.notes.value = application.notes ?? "";

    clearAllErrors();

    modalTitle.textContent = "Edit Application";

    deleteButton.hidden = false;

    openModal();
}


// ========================================
// 6. Open modal from Add Application button
// ========================================

addApplicationButton.addEventListener("click", () => {
    openNewApplicationForm();
});


// ========================================
// 7. Open modal when a card is clicked
// ========================================

pipeline.addEventListener("click", event => {
    const card = event.target.closest(".card");

    if (!card || !pipeline.contains(card)) {
        return;
    }

    const applicationId = card.dataset.id;

    // Find the selected application in state
    const application = state.applications.find(
        item => item.id === applicationId
    );

    if (application) {
        openEditApplicationForm(application);
    }
});


// ========================================
// 8. Keyboard support for cards
// ========================================

pipeline.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") {
        return;
    }

    const card = event.target.closest(".card");

    if (!card || !pipeline.contains(card)) {
        return;
    }

    event.preventDefault();

    const applicationId = card.dataset.id;

    const application = window.offerBoardState?.applications?.find(
        item => item.id === applicationId
    );

    if (application) {
        openEditApplicationForm(application);
    }
});


// ========================================
// 9. Close modal buttons
// ========================================

const closeButtons = document.querySelectorAll("[data-modal-close]");

closeButtons.forEach(button => {
    button.addEventListener("click", () => {
        closeModal();
        applicationForm.reset();
        editingApplicationId = null;
        clearAllErrors();
    });
});


// Close when the dark background is clicked
modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
        applicationForm.reset();
        editingApplicationId = null;
        clearAllErrors();
    }
});


// Close when Escape is pressed
document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        modal.classList.contains("is-open")
    ) {
        closeModal();
        applicationForm.reset();
        editingApplicationId = null;
        clearAllErrors();
    }
});


// ========================================
// 10. Clear validation errors
// ========================================

function clearError(fieldName, input) {
    errorElements[fieldName].textContent = "";

    input.classList.remove("is-invalid");

    input.removeAttribute("aria-invalid");
}


function clearAllErrors() {
    clearError("company", companyInput);
    clearError("role", roleInput);
    clearError("jobLink", jobLinkInput);
    clearError("deadline", deadlineInput);
}


// Display an error message under a field
function showError(fieldName, input, message) {
    errorElements[fieldName].textContent = message;

    input.classList.add("is-invalid");

    input.setAttribute("aria-invalid", "true");
}


// ========================================
// 11. Validate a date string
// ========================================

function isValidDate(dateString) {
    if (!dateString) {
        return true;
    }

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!datePattern.test(dateString)) {
        return false;
    }

    const [year, month, day] = dateString.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
    );
}


// ========================================
// 12. Validate the job link
// ========================================

function isValidJobLink(value) {
    if (!value) {
        return true;
    }

    try {
        const url = new URL(value);

        return (
            url.protocol === "http:" ||
            url.protocol === "https:"
        );
    } catch {
        return false;
    }
}


// ========================================
// 13. Validate the complete form
// ========================================

function validateForm(applicationData) {
    clearAllErrors();

    let isValid = true;

    // Company validation
    if (!applicationData.company) {
        showError(
            "company",
            companyInput,
            "Company name is required."
        );

        isValid = false;

    } else if (applicationData.company.length > 100) {
        showError(
            "company",
            companyInput,
            "Company name must not exceed 100 characters."
        );

        isValid = false;
    }


    // Role validation
    if (!applicationData.role) {
        showError(
            "role",
            roleInput,
            "Job role is required."
        );

        isValid = false;

    } else if (applicationData.role.length > 100) {
        showError(
            "role",
            roleInput,
            "Job role must not exceed 100 characters."
        );

        isValid = false;
    }


    // Job link validation
    if (!isValidJobLink(applicationData.jobLink)) {
        showError(
            "jobLink",
            jobLinkInput,
            "Enter a valid link beginning with http:// or https://."
        );

        isValid = false;
    }


    // Deadline validation
    if (!isValidDate(applicationData.deadline)) {
        showError(
            "deadline",
            deadlineInput,
            "Enter a valid deadline date."
        );

        isValid = false;
    }

    return isValid;
}


// ========================================
// 14. Read form values
// ========================================

function getFormData() {
    const formData = new FormData(applicationForm);

    return {
        company: formData.get("company").trim(),
        role: formData.get("role").trim(),

        stage: formData.get("stage"),
        jobType: formData.get("jobType"),

        location: formData.get("location").trim(),
        source: formData.get("source"),
        salary: formData.get("salary").trim(),
        jobLink: formData.get("jobLink").trim(),

        appliedDate: formData.get("appliedDate"),
        deadline: formData.get("deadline"),
        followUpDate: formData.get("followUpDate"),

        priority: formData.get("priority"),
        notes: formData.get("notes").trim()
    };
}


// ========================================
// 15. Save a new or edited application
// ========================================

applicationForm.addEventListener("submit", event => {
    event.preventDefault();

    const applicationData = getFormData();

    // Stop if any field is invalid
    if (!validateForm(applicationData)) {
        return;
    }

    if (editingApplicationId) {
        // Update the selected application
        updateApplication(
            editingApplicationId,
            applicationData
        );

    } else {
        // Create a new application
        addApplication(applicationData);
    }

    closeModal();

    applicationForm.reset();

    editingApplicationId = null;

    clearAllErrors();
});


// ========================================
// 16. Delete the selected application
// ========================================

deleteButton.addEventListener("click", () => {
    if (!editingApplicationId) {
        return;
    }

    const shouldDelete = confirm(
        "Are you sure you want to delete this application? This action cannot be undone."
    );

    if (!shouldDelete) {
        return;
    }

    deleteApplication(editingApplicationId);

    closeModal();

    applicationForm.reset();

    editingApplicationId = null;

    clearAllErrors();
});


// ========================================
// 17. Clear individual errors while typing
// ========================================

companyInput.addEventListener("input", () => {
    clearError("company", companyInput);
});

roleInput.addEventListener("input", () => {
    clearError("role", roleInput);
});

jobLinkInput.addEventListener("input", () => {
    clearError("jobLink", jobLinkInput);
});

deadlineInput.addEventListener("change", () => {
    clearError("deadline", deadlineInput);
});