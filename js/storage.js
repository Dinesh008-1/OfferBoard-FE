
const STORAGE_KEY = "offerboard-state";

// Save the current application state
export function saveState(state) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );
    } catch (error) {
        console.error("Could not save OfferBoard data:", error);
    }
}
