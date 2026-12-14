
 // js/render.js

import { state, STAGES } from "./state.js";


// Create an HTML element and add text safely
function createElement(tagName, className, text = "") {

    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    element.textContent = text;

    return element;
}


// Convert YYYY-MM-DD into a readable date
function formatDate(dateString) {

    if (!dateString) {
        return "Not applied";
    }

    const [year, month, day] = dateString.split("-");

    const monthNames = [
        "Jan", "Feb", "Mar", "Apr",
        "May", "Jun", "Jul", "Aug",
        "Sep", "Oct", "Nov", "Dec"
    ];

    const monthName = monthNames[Number(month) - 1];

    return `${Number(day)} ${monthName} ${year}`;
}


// Create one application card
function createCard(application) {

    // Main card element
    const card = createElement("article", "card");

    // Store the application's ID on the card
    card.dataset.id = application.id;


    // Card top section
    const cardTop = createElement("div", "card__top");

    const cardHeading = createElement("div", "");


    // Company name
    const company = createElement(
        "h3",
        "card__company",
        application.company
    );


    // Job role
    const role = createElement(
        "p",
        "card__role",
        application.role
    );


    cardHeading.append(company, role);


    // Three-dot menu (visual placeholder for a future feature)
    const menu = createElement(
        "span",
        "card__menu",
        "···"
    );

    menu.setAttribute("aria-hidden", "true");

    cardTop.append(cardHeading, menu);


    // Location
    const location = createElement(
        "p",
        "card__location",
        application.location || "Location not specified"
    );


    // Salary
    const salary = createElement(
        "p",
        "card__salary",
        application.salary || "Salary not specified"
    );


    // Card badges container
    const badges = createElement("div", "card__badges");


    // Source badge
    const sourceBadge = createElement(
        "span",
        "badge badge--source",
        application.source || "Unknown source"
    );


    // Priority badge
    const priority = application.priority || "medium";

    const priorityBadge = createElement(
        "span",
        `badge badge--${priority}`,
        `${priority.charAt(0).toUpperCase()}${priority.slice(1)} priority`
    );


    badges.append(sourceBadge, priorityBadge);


    // Card footer
    const footer = createElement("div", "card__footer");


    // Applied date label
    const dateLabel = createElement(
        "span",
        "",
        "Applied date"
    );


    // Applied date value
    const dateValue = createElement(
        "time",
        "",
        formatDate(application.appliedDate)
    );

    if (application.appliedDate) {
        dateValue.setAttribute(
            "datetime",
            application.appliedDate
        );
    }


    footer.append(dateLabel, dateValue);


    // Add all sections to the card
    card.append(
        cardTop,
        location,
        salary,
        badges,
        footer
    );


    return card;
}


// Render all five pipeline columns
export function render() {

    // Find the main pipeline container
    const pipeline = document.getElementById("pipeline");

    // Stop if the container does not exist
    if (!pipeline) {
        console.error("Pipeline container was not found.");
        return;
    }


    // Remove the previous board content
    pipeline.replaceChildren();


    // Loop through all five stages
    STAGES.forEach(stage => {

        // Get applications belonging to this stage
        const stageApplications = state.applications.filter(
            application => application.stage === stage.id
        );


        // Create the column
        const column = createElement(
            "section",
            "pipeline__column"
        );

        column.setAttribute(
            "aria-labelledby",
            `${stage.id}-title`
        );


        // Create column header
        const columnHeader = createElement(
            "header",
            "column-header"
        );


        // Header title group
        const titleGroup = createElement(
            "div",
            "column-header__title-group"
        );


        // Stage dot
        const stageDot = createElement(
            "span",
            `stage-dot stage-dot--${stage.id}`
        );

        stageDot.setAttribute("aria-hidden", "true");


        // Stage title
        const stageTitle = createElement(
            "h2",
            "column-header__title",
            stage.label
        );

        stageTitle.id = `${stage.id}-title`;


        titleGroup.append(stageDot, stageTitle);


        // Number of applications in this stage
        const count = createElement(
            "span",
            "column-header__count",
            String(stageApplications.length)
        );


        columnHeader.append(titleGroup, count);


        // Container for application cards
        const cardsContainer = createElement(
            "div",
            "column__cards"
        );


        // Create a card for every application in this stage
        stageApplications.forEach(application => {

            const card = createCard(application);

            cardsContainer.append(card);

        });


        // Add header and cards to the column
        column.append(columnHeader, cardsContainer);


        // Add the completed column to the pipeline
        pipeline.append(column);

    });

}
