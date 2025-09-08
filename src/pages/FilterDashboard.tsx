import React, { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

type Expense = {
  id: number;
  title: string;
  amount: number;
  category: "Food" | "Salary" | "Rent" | "Travel";
  date: string;
  type: "Income" | "Expense";
};

const FilterDashboard: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // filtered data is passed from Dashboard via state
  const { filtered } = location.state || { filtered: [] };

  // 📊 PIE DATA
  const pieData = useMemo(() => {
    const totals: { [key: string]: number } = {};
    filtered.forEach((e: Expense) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return Object.entries(totals).map(([name, value]) => ({ name, value }));
  }, [filtered]);

  // 📈 LINE DATA
  const lineData = useMemo(() => {
    const monthly: { [key: string]: { income: number; expense: number } } = {};
    filtered.forEach((e: Expense) => {
      const month = new Date(e.date).toLocaleString("default", { month: "short" });
      if (!monthly[month]) monthly[month] = { income: 0, expense: 0 };
      if (e.type === "Income") monthly[month].income += e.amount;
      else monthly[month].expense += e.amount;
    });
    return Object.entries(monthly).map(([month, values]) => ({
      month,
      ...values,
    }));
  }, [filtered]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Filtered Results</h1>

        {filtered.length === 0 ? (
          <p className="text-center text-gray-500">No results match your filters.</p>
        ) : (
          <>
            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Pie Chart */}
              <div className="bg-gray-50 p-4 rounded-lg shadow-md">
                <h2 className="text-lg font-semibold mb-3 text-center">Expenses by Category</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {pieData.map((_, i) => (
                        <Cell
                          key={i}
                          fill={["#4F46E5", "#22C55E", "#F97316", "#EF4444"][i % 4]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Line Chart */}
              <div className="bg-gray-50 p-4 rounded-lg shadow-md">
                <h2 className="text-lg font-semibold mb-3 text-center">Monthly Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={lineData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="income" stroke="#22C55E" name="Income" />
                    <Line type="monotone" dataKey="expense" stroke="#EF4444" name="Expense" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Expense List */}
            <ul className="space-y-2">
              {filtered.map((e: Expense) => (
                <li
                  key={e.id}
                  className="flex justify-between items-center bg-gray-50 border rounded-lg p-3 shadow-sm"
                >
                  <div>
                    <p className="font-medium">{e.title}</p>
                    <p className="text-sm text-gray-500">
                      {e.category} • {e.date}
                    </p>
                  </div>
                  <div
                    className={`font-bold ${
                      e.type === "Income" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {e.type === "Income" ? "+" : "-"} ${e.amount}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        <button
          onClick={() => navigate("/dashb")}
          className="mt-6 w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default FilterDashboard;
