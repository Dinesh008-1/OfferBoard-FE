// js/application.js

import { state } from "./state.js";
import { generateId } from "./utils.js";
import { saveState } from "./storage.js";
import { render } from "./render.js";


// Get today's date in the user's local timezone
function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Add a new application
export function addApplication(applicationData) {
    const today = getTodayDate();

    const application = {
        id: generateId(),

        company: applicationData.company.trim(),
        role: applicationData.role.trim(),

        stage: applicationData.stage,
        jobType: applicationData.jobType,

        location: applicationData.location.trim(),
        source: applicationData.source,
        salary: applicationData.salary.trim(),
        jobLink: applicationData.jobLink.trim(),

        appliedDate: applicationData.appliedDate,
        deadline: applicationData.deadline,
        followUpDate: applicationData.followUpDate,

        priority: applicationData.priority,
        notes: applicationData.notes.trim(),

        checklist: [],

        history: [
            {
                stage: applicationData.stage,
                date: today
            }
        ],

        createdAt: new Date().toISOString()
    };

    state.applications.push(application);

    saveState(state);
    render();

    return application;
}


// Update an existing application
export function updateApplication(applicationId, updates) {
    const application = state.applications.find(
        item => item.id === applicationId
    );

    if (!application) {
        return;
    }

    const previousStage = application.stage;

    // Update the existing application
    Object.assign(application, updates);

    // Keep the original ID unchanged
    application.id = applicationId;

    // Add history only when the stage changes
    if (updates.stage && updates.stage !== previousStage) {
        application.history ??= [];

        application.history.push({
            stage: updates.stage,
            date: getTodayDate()
        });
    }

    saveState(state);
    render();

    return application;
}


// Delete an application
export function deleteApplication(applicationId) {
    const applicationIndex = state.applications.findIndex(
        item => item.id === applicationId
    );

    if (applicationIndex === -1) {
        return;
    }

    state.applications.splice(applicationIndex, 1);

    saveState(state);
    render();
}