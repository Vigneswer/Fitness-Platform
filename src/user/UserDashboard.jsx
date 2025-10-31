import React, { useState } from "react";
import WeeklyActivityChart from "./WeeklyActivityChart";
import CaloriesTrendChart from "./CaloriesTrendChart";

const UserDashboard = () => {
  // Daily stats (can be updated)
  const [stats, setStats] = useState({
    calories: 1240,
    steps: 8560,
    water: 4,
    sleep: 7.5,
  });

  // Modal state
  const [modal, setModal] = useState(null);
  const [inputValue, setInputValue] = useState("");

  // Handle update
  const handleUpdate = () => {
    if (!inputValue) return;
    const updated = { ...stats };

    switch (modal) {
      case "calories":
        updated.calories = parseInt(inputValue);
        break;
      case "steps":
        updated.steps = parseInt(inputValue);
        break;
      case "water":
        updated.water = parseFloat(inputValue);
        break;
      case "sleep":
        updated.sleep = parseFloat(inputValue);
        break;
      default:
        break;
    }
    setStats(updated);
    setModal(null);
    setInputValue("");
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#1E1B3A] text-white">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-linear-to-b from-[#2D274E] to-[#1E1B3A] p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-pink-400 text-2xl font-bold mb-8">FitFusion</h1>
          <nav className="space-y-3">
            <button className="w-full text-left px-3 py-2 bg-pink-600/20 rounded-lg">
              Dashboard
            </button>
            <button className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-lg">
              Workouts
            </button>
            <button className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-lg">
              Meal Plans
            </button>
            <button className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-lg">
              Progress
            </button>
            <button className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-lg">
              Community
            </button>
          </nav>
        </div>

        <div className="mt-8">
          <p className="font-semibold">Alex Doe</p>
          <p className="text-gray-400 text-sm mb-4">alex.doe@email.com</p>
          <button className="flex items-center gap-2 text-gray-400 hover:text-white">
            <span>🔓</span> Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h2 className="text-2xl font-semibold mb-6">
          Good Morning, Alex 👋 <span className="text-pink-400">Keep pushing!</span>
        </h2>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard title="Calories Burned" value={`${stats.calories}`} onClick={() => setModal("calories")} />
          <StatCard title="Steps Walked" value={`${stats.steps}`} onClick={() => setModal("steps")} />
          <StatCard title="Water Intake" value={`${stats.water}/8 glasses`} onClick={() => setModal("water")} />
          <StatCard title="Sleep Hours" value={`${stats.sleep} hrs`} onClick={() => setModal("sleep")} />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <WeeklyActivityChart />
          <CaloriesTrendChart />
        </div>

        {/* Add Data Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">
          <button className="bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-xl font-semibold">
            Start Workout
          </button>
          <button className="bg-[#2A2550] hover:bg-[#3A3570] px-6 py-3 rounded-xl font-semibold">
            Add Meal
          </button>
          <button
            onClick={() => setModal("water")}
            className="bg-[#2A2550] hover:bg-[#3A3570] px-6 py-3 rounded-xl font-semibold"
          >
            Log Water
          </button>
        </div>

        {/* Input Modal */}
        {modal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-[#2A2550] p-6 rounded-xl w-80">
              <h3 className="text-xl font-semibold mb-4 capitalize">Update {modal}</h3>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={`Enter ${modal} value`}
                className="w-full px-3 py-2 rounded-lg bg-[#1E1B3A] border border-gray-500 text-white mb-4"
              />
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setModal(null)}
                  className="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="px-4 py-2 bg-pink-600 rounded-lg hover:bg-pink-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// small card component inside
const StatCard = ({ title, value, onClick }) => (
  <div
    className="bg-[#2A2550] p-5 rounded-2xl shadow-md cursor-pointer hover:bg-[#3A3570] transition"
    onClick={onClick}
  >
    <p className="text-sm text-gray-400">{title}</p>
    <h2 className="text-2xl font-bold mt-2">{value}</h2>
  </div>
);

export default UserDashboard;
