// Application initialization

document.addEventListener("DOMContentLoaded", async function () {
  console.log("DOM loaded, initializing app...");
  await window.AppInitializer.init();
});

// Handle any global errors
window.addEventListener("error", function (event) {
  console.error("Global error:", event.error);
});

// Add some debug info
console.log("Popup loaded, scripts available:", {
  storageManager: !!window.storageManager,
  mockAPI: !!window.mockAPI,
  authManager: !!window.authManager,
  UIManager: !!window.UIManager,
  EventHandlers: !!window.EventHandlers,
  AppInitializer: !!window.AppInitializer,
});

// Initialize the entire application
async function initializeApp() {
  try {
    // Show loading state
    window.UIManager.showLoading();

    // Small delay to show loading state
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Initialize auth state
    const isLoggedIn = await window.authManager.init();

    if (isLoggedIn) {
      const user = window.authManager.getCurrentUser();

      window.UIManager.showUserProfile(user);
    } else {
      window.UIManager.showLoginForm();
    }

    // Initialize event handlers
    window.EventHandlers.bindEvents();
  } catch (error) {
    console.error("App initialization error:", error);
    window.UIManager.showLoginForm();
    window.EventHandlers.bindEvents();
  }
}

// Make function available globally
window.AppInitializer = {
  init: initializeApp,
};
