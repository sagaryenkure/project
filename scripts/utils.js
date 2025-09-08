// Utility functions

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function setLoadingState(button, isLoading) {
  const spinner = button.querySelector(".btn-spinner");
  const btnText = button.querySelector(".btn-text");

  if (isLoading) {
    button.classList.add("loading");
    button.disabled = true;
    if (spinner) spinner.classList.remove("hidden");
  } else {
    button.classList.remove("loading");
    button.disabled = false;
    if (spinner) spinner.classList.add("hidden");
  }
}

// Show error message
function showError(message) {
  const errorToast = document.getElementById("error-toast");
  const errorMessage = document.getElementById("error-message");

  if (errorMessage) errorMessage.textContent = message;
  if (errorToast) errorToast.classList.remove("hidden");

  // Auto-hide after 3 seconds
  setTimeout(() => {
    if (errorToast) errorToast.classList.add("hidden");
  }, 3000);
}
// Show success message
function showSuccess(message) {
  const successToast = document.getElementById("success-toast");
  const successMessage = document.getElementById("success-message");

  if (successMessage) successMessage.textContent = message;
  if (successToast) successToast.classList.remove("hidden");

  // Auto-hide after 3 seconds
  setTimeout(() => {
    if (successToast) successToast.classList.add("hidden");
  }, 3000);
}

// Clear all error messages
function clearErrors() {
  const errorToast = document.getElementById("error-toast");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");

  if (errorToast) errorToast.classList.add("hidden");
  if (emailError) emailError.textContent = "";
  if (passwordError) passwordError.textContent = "";
}

// Hide all containers
function hideAllContainers() {
  const containers = ["loading", "logged-in", "logged-out"];
  containers.forEach((id) => {
    const element = document.getElementById(id);
    if (element) element.classList.add("hidden");
  });
}

// Show specific container
function showContainer(containerId) {
  hideAllContainers();
  const container = document.getElementById(containerId);
  if (container) container.classList.remove("hidden");
}

// Make functions available globally
window.Utils = {
  isValidEmail,
  setLoadingState,
  showError,
  showSuccess,
  clearErrors,
  hideAllContainers,
  showContainer,
};
