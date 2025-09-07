import React, { useState, useEffect } from "react";
import { Button } from "../Components/ui/button";
import { Trash2 } from "lucide-react";
import { format } from "date-fns";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));

  useEffect(() => {
    const savedMeals = JSON.parse(localStorage.getItem("nutrition-meals") || "[]");
    setMeals(savedMeals);
  }, []);

  const handleAddMeal = () => {
    const name = prompt("Enter meal name:");
    const calories = parseInt(prompt("Enter calories:"), 10) || 0;

    if (!name) return;

    const newMeal = {
      id: Date.now().toString(),
      name,
      calories,
      date: selectedDate,
    };

    const updatedMeals = [newMeal, ...meals];
    setMeals(updatedMeals);
    localStorage.setItem("nutrition-meals", JSON.stringify(updatedMeals));
  };

  const handleClearAll = () => {
    if (window.confirm("Clear all meals for today?")) {
      const remainingMeals = meals.filter((meal) => meal.date !== selectedDate);
      setMeals(remainingMeals);
      localStorage.setItem("nutrition-meals", JSON.stringify(remainingMeals));
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center">Nutrition Tracker</h1>

        {/* Date selector */}
        <div className="text-center">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-black px-2 py-1 rounded"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-center gap-4">
          <Button onClick={handleAddMeal} className="bg-sky-400 text-black">
            Add Meal
          </Button>
          <Button
            onClick={handleClearAll}
            className="bg-red-500/70 text-white"
            disabled={meals.filter((m) => m.date === selectedDate).length === 0}
          >
            <Trash2 className="w-4 h-4 mr-2 inline" />
            Clear Today's Meals
          </Button>
        </div>

        {/* Meal list */}
        <div className="bg-slate-800 rounded-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Meals for {selectedDate}</h2>
          {meals.filter((m) => m.date === selectedDate).length === 0 ? (
            <p className="text-slate-400">No meals logged for today.</p>
          ) : (
            <ul className="space-y-2">
              {meals
                .filter((m) => m.date === selectedDate)
                .map((meal) => (
                  <li
                    key={meal.id}
                    className="flex justify-between bg-slate-700 p-2 rounded"
                  >
                    <span>{meal.name}</span>
                    <span>{meal.calories} cal</span>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
