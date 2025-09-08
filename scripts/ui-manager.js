// Show loading state
function showLoading() {
  window.Utils.showContainer("loading");
}

// Show user profile
function showUserProfile(user) {
  window.Utils.showContainer("logged-in");

  const username = document.getElementById("username");
  const useremail = document.getElementById("email");
  const plan = document.getElementById("plan");

  if (username) username.textContent = user?.username;
  if (useremail) useremail.textContent = user?.email;
  if (plan) plan.textContent = user?.plan;
}

// Show login form
function showLoginForm() {
  window.Utils.showContainer("logged-out");
}

// Set button loading state by ID
function setButtonLoading(buttonId, isLoading) {
  const button = document.getElementById(buttonId);
  if (button) {
    window.Utils.setLoadingState(button, isLoading);
  }
}

// Reset login form
function resetLoginForm() {
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.reset();
    window.Utils.clearErrors();
  }
}

// Get form values
function getLoginFormValues() {
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");

  return {
    email: emailInput ? emailInput?.value : "",
    password: passwordInput ? passwordInput?.value : "",
  };
}

// Show error message
function showError(message) {
  window.Utils.showError(message);
}

// Show success message
function showSuccess(message) {
  window.Utils.showSuccess(message);
}

// Clear errors
function clearErrors() {
  window.Utils.clearErrors();
}

// Make functions available globally
window.UIManager = {
  showLoading,
  showUserProfile,
  showLoginForm,
  setButtonLoading,
  resetLoginForm,
  getLoginFormValues,
  showError,
  showSuccess,
  clearErrors,
};
