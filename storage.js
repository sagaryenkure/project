// Save user token to Chrome storage
async function saveToken(token) {
  try {
    if (typeof chrome !== "undefined" && chrome.storage) {
      await chrome.storage.local.set({ [window.ENV.STORAGE_KEY]: token });
    } else {
      // Fallback for development/testing
      localStorage.setItem(window.ENV.STORAGE_KEY, token);
    }
    console.log("Token saved successfully");
  } catch (error) {
    console.error("Error saving token:", error);
    throw error;
  }
}

// Get user token from Chrome storage
async function getToken() {
  try {
    if (typeof chrome !== "undefined" && chrome.storage) {
      const result = await chrome.storage.local.get(window.ENV.STORAGE_KEY);
      return result[window.ENV.STORAGE_KEY] || null;
    } else {
      // Fallback for development/testing
      return localStorage.getItem(window.ENV.STORAGE_KEY);
    }
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
}

// Remove user token from Chrome storage
async function removeToken() {
  try {
    if (typeof chrome !== "undefined" && chrome.storage) {
      await chrome.storage.local.remove(window.ENV.STORAGE_KEY);
    } else {
      // Fallback for development/testing
      localStorage.removeItem(window.ENV.STORAGE_KEY);
    }
    console.log("Token removed successfully");
  } catch (error) {
    console.error("Error removing token:", error);
    throw error;
  }
}

// Check if user is logged in
async function isLoggedIn() {
  const token = await getToken();
  return !!token;
}

// Parse JWT token to get user data
function parseToken(token) {
  try {
    const payload = token.split(".")[1];
    const decoded = atob(payload);
    return JSON.parse(decoded);
  } catch (error) {
    console.error("Error parsing token:", error);
    return null;
  }
}

// Make functions available globally
window.storageManager = {
  saveToken,
  getToken,
  removeToken,
  isLoggedIn,
  parseToken,
};
