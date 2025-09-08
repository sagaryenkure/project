// Authentication Manager

let currentUser = null;

// Initialize auth state
async function initAuth() {
  try {
    const token = await window.storageManager.getToken();
    console.log("Token from storage:", token ? "Found" : "Not found");

    if (token) {
      const TokenPayload = window.storageManager.parseToken(token);

      if (TokenPayload && TokenPayload.exp > Math.floor(Date.now() / 1000)) {
        currentUser = TokenPayload.user;
        console.log("Token valid, user logged in:", currentUser);
        return true;
      } else {
        // Token expired, remove it
        console.log("Token expired, removing...");
        await window.storageManager.removeToken();
        return false;
      }
    }
    console.log("No token found, user not logged in");
    return false;
  } catch (error) {
    console.error("Auth initialization error:", error);
    return false;
  }
}

// Login with email and password
async function login(email, password) {
  try {
    console.log("Auth: Attempting login for", email);
    const response = await window.mockAPI.login(email, password);
    console.log("Auth: Login response received", response);

    if (response.success) {
      console.log("Auth: Saving token and setting current user");
      await window.storageManager.saveToken(response.token);
      // user is not here , here is just token and the success
      const user = window.authManager.getCurrentUser();

      console.log("Auth: Login successful, user:", user);
      return { success: true, user };
    } else {
      console.log("Auth: Login response not successful");
      return { success: false, error: "Login failed" };
    }
  } catch (error) {
    console.error("Auth: Login error:", error);
    return { success: false, error: error.message };
  }
}

// OAuth login
async function oauthLogin(provider) {
  try {
    const response = await window.mockAPI.oauthLogin(provider);

    if (response.success) {
      await window.storageManager.saveToken(response.token);
      currentUser = response.user;
      return { success: true, user: response.user };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Logout
async function logout() {
  try {
    await window.mockAPI.logout();
    await window.storageManager.removeToken();
    currentUser = null;
    return { success: true };
  } catch (error) {
    console.error("Logout error:", error);
    // Even if API fails, clear local data
    await window.storageManager.removeToken();
    currentUser = null;
    return { success: true };
  }
}

// Get current user
function getCurrentUser() {
  return currentUser;
}

// Check if user is logged in
function isLoggedIn() {
  return !!currentUser;
}

// Make functions available globally
window.authManager = {
  init: initAuth,
  login,
  oauthLogin,
  logout,
  getCurrentUser,
  isLoggedIn,
};
