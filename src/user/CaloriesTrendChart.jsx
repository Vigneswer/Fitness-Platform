import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", calories: 2200 },
  { day: "Tue", calories: 2000 },
  { day: "Wed", calories: 2500 },
  { day: "Thu", calories: 2300 },
  { day: "Fri", calories: 2100 },
  { day: "Sat", calories: 2600 },
  { day: "Sun", calories: 2400 },
];

const CaloriesTrendChart = () => {
  return (
    <div className="bg-[#2A2550] p-5 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-4">Calories Trend</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="day" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip />
          <Line type="monotone" dataKey="calories" stroke="#ec4899" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CaloriesTrendChart;
