// MoodTracker.jsx
import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';

const weeklyMoodData = [
  { day: 'Mon', mood: 4 },
  { day: 'Tue', mood: 3 },
  { day: 'Wed', mood: 3 },
  { day: 'Thu', mood: 2 },
  { day: 'Fri', mood: 1 },
  { day: 'Sat', mood: 4 },
  { day: 'Sun', mood: 5 },
];

const yearlyMoodData = [
  { mood: '😡', count: 60, color: '#f56565' },
  { mood: '😟', count: 28, color: '#f6ad55' },
  { mood: '😐', count: 55, color: '#ecc94b' },
  { mood: '😊', count: 113, color: '#48bb78' },
  { mood: '😁', count: 86, color: '#38a169' },
];

export default function MoodTracker() {
  const [activeTab, setActiveTab] = useState('weekly');

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#FFF3F3', color: '#310b5a' }}>
      <h1 className="text-3xl font-bold mb-6">Emotion Tracker</h1>

      {/* Streaks */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 p-4 bg-white rounded-xl shadow-md text-center">
          <p className="text-xl font-bold text-[#310b5a]">65</p>
          <p className="text-gray-500">Longest Streak</p>
        </div>
        <div className="flex-1 p-4 bg-white rounded-xl shadow-md text-center">
          <p className="text-xl font-bold text-[#310b5a]">58</p>
          <p className="text-gray-500">Current Streak</p>
        </div>
        <div className="flex-1 p-4 bg-white rounded-xl shadow-md text-center">
          <p className="text-xl font-bold text-[#310b5a]">482</p>
          <p className="text-gray-500">Lifetime Days</p>
        </div>
      </div>

      {/* Mood Chart */}
      <div className="p-6 bg-white rounded-xl shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Mood Chart</h2>
        <div className="flex gap-2 mb-4">
          {['weekly', 'monthly', 'yearly'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-full ${
                activeTab === tab ? 'bg-[#793eab] text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        {activeTab === 'weekly' && (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyMoodData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="mood" fill="#793eab" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Mood Count */}
      <div className="p-6 bg-white rounded-xl shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Mood Count</h2>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={yearlyMoodData}
              dataKey="count"
              nameKey="mood"
              cx="50%"
              cy="50%"
              outerRadius={70}
              label
            >
              {yearlyMoodData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Average Daily Mood */}
      <div className="p-6 bg-white rounded-xl shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Average Daily Mood</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyMoodData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="mood" fill="#310b5a" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Mood Stability */}
      <div className="p-6 bg-white rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Mood Stability</h2>
        <p className="text-[#310b5a] text-lg mb-2">64 / 100</p>
        <div className="w-full h-24 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
          Trend graph placeholder
        </div>
      </div>
    </div>
  );
}
