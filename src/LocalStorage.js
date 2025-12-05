// Save Redux state to localStorage
export const saveState = (state) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem("reduxState", serialized);
  } catch (err) {
    console.error("Error saving state:", err);
  }
};

// Load Redux state from localStorage
export const loadState = () => {
  try {
    const serialized = localStorage.getItem("reduxState");
    if (!serialized) return undefined;   // Redux will use default slice values
    return JSON.parse(serialized);
  } catch (err) {
    console.error("Error loading persisted state:", err);
    return undefined;
  }
};
