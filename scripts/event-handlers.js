// Event handlers for the popup

// Handle login form submission
async function handleLogin(e) {
  e.preventDefault();

  const { email, password } = window.UIManager.getLoginFormValues();

  // Basic validation
  if (!email || !password) {
    window.UIManager.showError("Please fill in all fields");
    return;
  }

  if (!window.Utils.isValidEmail(email)) {
    window.UIManager.showError("Please enter a valid email address");
    return;
  }

  window.UIManager.setButtonLoading("login-btn", true);
  window.UIManager.clearErrors();

  try {
    const result = await window.authManager.login(email, password);
    console.log("Login result:", result);

    if (result.success) {
      console.log("Login successful:", result.user);
      const isLoggedIn = await window.authManager.init();

      if (isLoggedIn) {
        const user = window.authManager.getCurrentUser();
        window.UIManager.showUserProfile(user);
      }
      // window.UIManager.showUserProfile(result.user);
    } else {
      console.log("Login failed:", result.error);
      window.UIManager.showError(result.error || "Login failed");
    }
  } catch (error) {
    console.error("Login error:", error);
    window.UIManager.showError("Network error. Please try again.");
  } finally {
    window.UIManager.setButtonLoading("login-btn", false);
  }
}

// Handle OAuth login
async function handleOAuthLogin(provider) {
  const buttonId = provider === "google" ? "google-login" : "github-login";
  window.UIManager.setButtonLoading(buttonId, true);

  try {
    const result = await window.authManager.oauthLogin(provider);

    if (result.success) {
      console.log("OAuth login successful:", result.user);
      window.UIManager.showUserProfile(result.user);
    } else {
      console.log("OAuth login failed:", result.error);
      window.UIManager.showError(result.error || `${provider} login failed`);
    }
  } catch (error) {
    console.error("OAuth login error:", error);
    window.UIManager.showError(`${provider} login error. Please try again.`);
  } finally {
    window.UIManager.setButtonLoading(buttonId, false);
  }
}

// Handle sign out
async function handleSignOut() {
  window.UIManager.setButtonLoading("sign-out-btn", true);

  try {
    await window.authManager.logout();
    console.log("Logout successful");
    window.UIManager.showLoginForm();
    window.UIManager.resetLoginForm();
  } catch (error) {
    console.error("Sign out error:", error);
    // Still show login form even if logout API fails
    window.UIManager.showLoginForm();
    window.UIManager.resetLoginForm();
  } finally {
    window.UIManager.setButtonLoading("sign-out-btn", false);
  }
}

// Bind all event listeners
function bindEvents() {
  const loginForm = document.getElementById("login-form");
  const signOutBtn = document.getElementById("sign-out-btn");
  const googleLoginBtn = document.getElementById("google-login");
  const githubLoginBtn = document.getElementById("github-login");

  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
  }

  if (signOutBtn) {
    signOutBtn.addEventListener("click", handleSignOut);
  }

  if (googleLoginBtn) {
    googleLoginBtn.addEventListener("click", () => handleOAuthLogin("google"));
  }

  if (githubLoginBtn) {
    githubLoginBtn.addEventListener("click", () => handleOAuthLogin("github"));
  }
}

// Make functions available globally
window.EventHandlers = {
  handleLogin,
  handleOAuthLogin,
  handleSignOut,
  bindEvents,
};
