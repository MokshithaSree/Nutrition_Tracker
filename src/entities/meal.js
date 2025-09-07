// Handles CRUD for meals using localStorage
export const Meal = {
  create: async (data) => {
    const newMeal = {
      ...data,
      id: Date.now().toString(),
      created_date: new Date().toISOString(),
    };
    const meals = JSON.parse(localStorage.getItem("nutrition-meals") || "[]");
    meals.unshift(newMeal);
    localStorage.setItem("nutrition-meals", JSON.stringify(meals));
    return newMeal;
  },

  filter: async () => {
    return JSON.parse(localStorage.getItem("nutrition-meals") || "[]");
  },

  delete: async (id) => {
    const meals = JSON.parse(localStorage.getItem("nutrition-meals") || "[]");
    const updated = meals.filter((m) => m.id !== id);
    localStorage.setItem("nutrition-meals", JSON.stringify(updated));
  },
};
