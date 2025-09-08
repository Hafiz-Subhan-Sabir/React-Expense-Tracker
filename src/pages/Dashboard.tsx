import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Filters from "../components/Filters";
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

const Dashboard: React.FC = () => {
  const [expense, setExpense] = useState<Expense[]>(() => {
  const stored = localStorage.getItem("expenses");
  return stored ? JSON.parse(stored) : [];
  });
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [category, setCategory] = useState<"Salary" | "Food" | "Rent" | "Travel">("Salary");
  const [date, setDate] = useState("");
  const [type, setType] = useState<"Income" | "Expense">("Expense");

  // filters
  const [selectedType, setSelectedType] = useState<"All" | "Income" | "Expense">("All");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | "Salary" | "Food" | "Rent" | "Travel"
  >("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expense));
  }, [expense]);
  
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newExpense: Expense = {
      id: Date.now(),
      title,
      amount,
      category,
      date,
      type,
    };
    setExpense([...expense, newExpense]);
    // reset inputs
    setTitle("");
    setAmount(0);
    setCategory("Salary");
    setDate("");
    setType("Expense");
  };

  //  apply filters
  const applyFilters = () => {
    if (!selectedType && !selectedCategory && !startDate && !endDate) {
      alert("Please select at least one filter option!");
      return;
    }

    let filtered = expense;
    if (selectedType !== "All") {
      filtered = filtered.filter((e) => e.type === selectedType);
    }
    if (selectedCategory !== "All") {
      filtered = filtered.filter((e) => e.category === selectedCategory);
    }
    if (startDate && endDate) {
      filtered = filtered.filter(
        (e) =>
          new Date(e.date) >= new Date(startDate) &&
          new Date(e.date) <= new Date(endDate)
      );
    }

    // Navigate to FilterDashboard & pass filtered results
    navigate("/filterdashb", { state: { filtered } });
  };
   const pieData = useMemo(() => {
    const totals: { [key: string]: number } = {};
    expense.forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return Object.entries(totals).map(([name, value]) => ({ name, value }));
  }, [expense]);

  // 📈 LINE CHART DATA (monthly trend)
  const lineData = useMemo(() => {
    const monthly: { [key: string]: { income: number; expense: number } } = {};
    expense.forEach((e) => {
      const month = new Date(e.date).toLocaleString("default", { month: "short" });
      if (!monthly[month]) monthly[month] = { income: 0, expense: 0 };
      if (e.type === "Income") monthly[month].income += e.amount;
      else monthly[month].expense += e.amount;
    });

    return Object.entries(monthly).map(([month, values]) => ({
      month,
      ...values,
    }));
  }, [expense]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">Expense Tracker</h1>

        {/* ... your existing form and filters */}

        {/* 📊 CHARTS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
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
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">Expense Tracker</h1>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"
        >
          <div>
            <label className="block font-medium">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400"
              placeholder="e.g. Grocery shopping"
            />
          </div>

          <div>
            <label className="block font-medium">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400"
              placeholder="e.g. 250"
            />
          </div>

          <div className="col-span-2">
            <label className="block font-medium">Category</label>
            <div className="flex items-center gap-6 mt-2">
              {["Salary", "Food", "Rent", "Travel"].map((c) => (
                <label key={c} className="flex items-center gap-2">
                  <input
                    type="radio"
                    value={c}
                    checked={category === c}
                    onChange={(e) => setCategory( e.target.value as "Food" | "Travel" | "Rent" | "Salary")}
                    className="accent-green-500"
                  />
                  {c}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-medium">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="col-span-2">
            <label className="block font-medium">Type</label>
            <div className="flex items-center gap-6 mt-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Income"
                  checked={type === "Income"}
                  onChange={() => setType("Income")}
                  className="accent-green-500"
                />
                Income
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Expense"
                  checked={type === "Expense"}
                  onChange={() => setType("Expense")}
                  className="accent-red-500"
                />
                Expense
              </label>
            </div>
          </div>

          <div className="col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Add {type}
            </button>
          </div>
        </form>

        {/* Filters Component */}
        <Filters
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          applyFilters={applyFilters}
        />

        {/* Expense List */}
        <h2 className="text-xl font-semibold mb-3">All Records</h2>
        <ul className="space-y-2">
          {expense.map((e) => (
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
      </div>
      </div>
      </div>
    </div>
  );
};

export default Dashboard;
