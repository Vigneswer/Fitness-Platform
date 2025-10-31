import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", calories: 400 },
  { day: "Tue", calories: 800 },
  { day: "Wed", calories: 1200 },
  { day: "Thu", calories: 300 },
  { day: "Fri", calories: 900 },
  { day: "Sat", calories: 700 },
  { day: "Sun", calories: 1000 },
];

const WeeklyActivityChart = () => {
  return (
    <div className="bg-[#2A2550] p-5 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-4">Weekly Activity</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="day" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip />
          <Bar dataKey="calories" fill="#ec4899" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeeklyActivityChart;
