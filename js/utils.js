
// js/utils.js

// Generate a unique ID
export function generateId() {

    // Use the browser's built-in UUID generator
    if (crypto.randomUUID) {
        return crypto.randomUUID();
    }

    // Fallback for browsers without randomUUID support
    return (
        Date.now().toString(36) +
        Math.random().toString(36).substring(2)
    );

}
