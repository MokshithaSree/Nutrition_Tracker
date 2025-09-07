// Handles user data + goals using localStorage
export const User = {
  me: async () => {
    return JSON.parse(localStorage.getItem("nutrition-user") || "null");
  },

  login: async () => {
    alert("Login system not implemented (using localStorage only)");
  },

  logout: async () => {
    localStorage.removeItem("nutrition-user");
    alert("User logged out (mock)");
  },

  updateMyUserData: async (data) => {
    localStorage.setItem("nutrition-user", JSON.stringify(data));
    return data;
  },
};
