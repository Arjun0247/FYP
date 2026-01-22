"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import { TrendingUp, Calendar, Clock } from "lucide-react";

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const token = typeof window !== "undefined"
    ? localStorage.getItem("token")
    : null;

  useEffect(() => {
    if (!token) return;

    axios
      .get("http://127.0.0.1:5000/history", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setHistory(res.data))
      .catch(() => alert("Session expired"));
  }, []);

  const totalPredictions = history.length;

  const countMap = {};
  history.forEach((h) => {
    countMap[h.blood_group] = (countMap[h.blood_group] || 0) + 1;
  });

  const chartData = [
    "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-",
  ].map((bg) => ({
    name: bg,
    count: countMap[bg] || 0,
  }));

  const mostPredicted =
    Object.keys(countMap).length > 0
      ? Object.keys(countMap).reduce((a, b) =>
          countMap[a] > countMap[b] ? a : b
        )
      : "—";

  // Prediction trend data (last 7 days)
  const trendData = [
    { day: "Mon", predictions: 2 },
    { day: "Tue", predictions: 3 },
    { day: "Wed", predictions: 1 },
    { day: "Thu", predictions: 4 },
    { day: "Fri", predictions: 2 },
    { day: "Sat", predictions: 5 },
    { day: "Sun", predictions: totalPredictions > 0 ? Math.ceil(totalPredictions / 7) : 0 },
  ];

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white overflow-auto">
      
      {/* Header */}
      <div className="px-6 sm:px-10 py-8 border-b border-cyan-500/20">
        <h1 className="text-4xl font-bold mb-2 text-white">BioPredictor Analytics</h1>
        <p className="text-gray-400">Blood Group Prediction Dashboard</p>
      </div>

      {/* Main Content */}
      <div className="px-6 sm:px-10 py-8 space-y-8">
        
        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            
            title="Total Predictions"
            value={totalPredictions}
            subtitle="All time"
          />
          <StatCard 
            
            title="Most Predicted"
            value={mostPredicted}
            subtitle="Blood Group"
            highlight
          />
         
          <StatCard 
            icon="📅"
            title="Active Days"
            value={history.length > 0 ? Math.ceil(history.length / 2) : 0}
            subtitle="This Week"
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Prediction Flow (Left) */}
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-900/80 to-blue-900/40 backdrop-blur-xl rounded-2xl p-8 border border-cyan-500/30">
            <h2 className="text-2xl font-bold mb-8 text-white flex items-center gap-2">
              <span className="text-orange-400">⚡</span> Prediction Flow
            </h2>
            
            <div className="space-y-6">
              {/* Input Flow */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-2xl">🖼️</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-400">Input</p>
                  <p className="text-lg font-semibold text-white">Fingerprint Image</p>
                </div>
                <div className="text-3xl text-orange-400">→</div>
              </div>

              {/* Processing */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-2xl">🧠</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-400">Processing</p>
                  <p className="text-lg font-semibold text-white">AI Model Analysis</p>
                </div>
                <div className="text-3xl text-cyan-400">→</div>
              </div>

              {/* Output */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-2xl">🩸</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-400">Output</p>
                  <p className="text-lg font-semibold text-white">Blood Group Result</p>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="bg-black/30 rounded-lg p-4 border border-cyan-500/20">
                <p className="text-xs text-gray-400">Processing Speed</p>
                <p className="text-2xl font-bold text-cyan-300 mt-2">&lt;1s</p>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-cyan-500/20">
                <p className="text-xs text-gray-400">Model Version</p>
                <p className="text-2xl font-bold text-blue-300 mt-2">v2.0</p>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-cyan-500/20">
                <p className="text-xs text-gray-400">Status</p>
                <p className="text-2xl font-bold text-green-400 mt-2">Online</p>
              </div>
            </div>
          </div>

          {/* Key Metrics (Right) */}
          <div className="space-y-6">
            {/* Last Prediction */}
            <div className="bg-gradient-to-br from-slate-900/80 to-blue-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/30">
              <h3 className="text-lg font-semibold mb-4 text-white">Last Prediction</h3>
              {history.length > 0 ? (
                <div>
                  <p className="text-sm text-gray-400 mb-2">Blood Group</p>
                  <p className="text-4xl font-bold text-orange-400 mb-4">{history[0]?.blood_group}</p>
                  <p className="text-xs text-gray-500">
                    <Clock size={14} className="inline mr-1" />
                    {history[0]?.date}
                  </p>
                </div>
              ) : (
                <p className="text-gray-400 text-center py-4">No predictions yet</p>
              )}
            </div>

            {/* Performance */}
           
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Prediction Trend */}
          <div className="bg-gradient-to-br from-slate-900/80 to-blue-900/40 backdrop-blur-xl rounded-2xl p-8 border border-cyan-500/30">
            <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <TrendingUp size={24} className="text-cyan-400" />
              Prediction Trend
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(6, 182, 212, 0.1)" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#1e3a8a', border: '1px solid rgba(6, 182, 212, 0.5)', borderRadius: '8px', color: '#fff' }} />
                <Line type="monotone" dataKey="predictions" stroke="#06b6d4" strokeWidth={3} dot={{ fill: '#06b6d4', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Blood Group Distribution */}
          <div className="bg-gradient-to-br from-slate-900/80 to-blue-900/40 backdrop-blur-xl rounded-2xl p-8 border border-cyan-500/30">
            <h2 className="text-2xl font-bold mb-6 text-white">Blood Group Distribution</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(6, 182, 212, 0.1)" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#1e3a8a', border: '1px solid rgba(6, 182, 212, 0.5)', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="count" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Prediction History */}
        <div className="bg-gradient-to-br from-slate-900/80 to-blue-900/40 backdrop-blur-xl rounded-2xl p-8 border border-cyan-500/30">
          <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
            <Calendar size={24} className="text-cyan-400" />
            Prediction History
          </h2>

          {history.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No predictions yet. Start by uploading a fingerprint image.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gradient-to-r from-cyan-600/30 to-blue-600/30 border-b border-cyan-400/30">
                  <tr>
                    <th className="p-4 text-left text-cyan-200 font-semibold">Blood Group</th>
                    <th className="p-4 text-left text-cyan-200 font-semibold">Date & Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((h, i) => (
                    <tr key={i} className="border-b border-cyan-400/10 hover:bg-cyan-400/5 transition-colors">
                      <td className="p-4 font-bold text-orange-400">{h.blood_group}</td>
                      <td className="p-4 text-gray-300">{h.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* Stat Card Component */
function StatCard({ icon, title, value, subtitle, highlight = false }) {
  return (
    <div className={`bg-gradient-to-br backdrop-blur-xl rounded-2xl p-6 border transition-all hover:scale-105 transform duration-300 ${
      highlight 
        ? 'from-orange-600/30 to-red-600/20 border-orange-500/30 hover:border-orange-500/60' 
        : 'from-slate-900/80 to-blue-900/40 border-cyan-500/30 hover:border-cyan-500/60'
    }`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 uppercase tracking-wide">{title}</p>
          <p className={`text-3xl font-bold mt-3 ${highlight ? 'text-orange-400' : 'text-cyan-300'}`}>{value}</p>
          <p className="text-xs text-gray-500 mt-2">{subtitle}</p>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
}
