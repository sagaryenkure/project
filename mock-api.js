// Mock login with email and password
async function login(email, password) {
  try {
    const response = await fetch(window.ENV.API_URL + "/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.log("API Login Failed:", errorData.message);
      throw new Error(errorData.message || "Login failed");
    }

    const data = await response.json();
    return {
      success: true,
      token: data.token,
    };
  } catch (error) {
    console.error("Login Error:", error.message);
    throw error;
  }
}

// Mock OAuth login
async function oauthLogin(provider) {
  const mockOAuthUser = {
    id: Math.floor(Math.random() * 1000) + 100,
    email: `user@${provider}.com`,
    username: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`,
    plan: "Basic",
  };

  const token = generateToken(mockOAuthUser);

  return {
    success: true,
    token,
    user: mockOAuthUser,
  };
}

// Mock logout
async function logout() {
  return { success: true };
}

// Mock user profile fetch
async function getUserProfile(token) {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload));

    return {
      success: true,
      user: {
        id: decoded.id,
        email: decoded.email,
        username: decoded.username,
        plan: decoded.plan,
      },
    };
  } catch (error) {
    throw new Error("Invalid token");
  }
}

// Make functions available globally
window.mockAPI = {
  login,
  oauthLogin,
  logout,
  getUserProfile,
};
