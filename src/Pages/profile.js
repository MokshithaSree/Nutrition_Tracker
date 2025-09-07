import React, { useState, useEffect } from "react";
import { Button } from "../Components/ui/button";
import { Card } from "../Components/ui/card";
import { Input } from "../Components/ui/input";
import { Label } from "../Components/ui/label";

export default function Profile() {
  const [dailyGoals, setDailyGoals] = useState({
    calories: 2000,
    protein: 150,
    carbohydrates: 250,
    fats: 65,
    fiber: 25,
    sugar: 50,
  });

  useEffect(() => {
    const savedGoals = JSON.parse(localStorage.getItem("nutrition-goals"));
    if (savedGoals) setDailyGoals(savedGoals);
  }, []);

  const handleGoalChange = (field, value) => {
    setDailyGoals((prev) => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  const handleSaveGoals = () => {
    localStorage.setItem("nutrition-goals", JSON.stringify(dailyGoals));
    alert("Daily goals saved!");
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center">Profile Settings</h1>

        <Card className="bg-slate-800">
          <div className="mb-2 font-bold text-lg">
            <h2 className="font-semibold text-gray-900">Daily Nutrition Goals</h2>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {Object.keys(dailyGoals).map((key) => (
                <div key={key}>
                  <Label className="capitalize">{key}</Label>
                  <Input
                    type="number"
                    value={dailyGoals[key]}
                    onChange={(e) => handleGoalChange(key, e.target.value)}
                    className="mt-1"
                  />
                </div>
              ))}
            </div>
            <Button
              onClick={handleSaveGoals}
              className="w-full bg-sky-400 text-black"
            >
              Save Goals
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
