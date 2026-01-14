// src/components/CardDashboard.js
import React, { useEffect, useState } from "react";
import { getItems } from "../api";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function CardDashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getItems();
    setItems(res.data || []);
  };

  // 📊 CATEGORY COUNT
  const categoryCounts = {};
  items.forEach((i) => {
    categoryCounts[i.category] =
      (categoryCounts[i.category] || 0) + 1;
  });

  const barData = {
    labels: Object.keys(categoryCounts),
    datasets: [
      {
        label: "Medicines by Category",
        data: Object.values(categoryCounts),
        backgroundColor: "#2d9cdb",
        borderRadius: 6,
      },
    ],
  };

  const pieData = {
    labels: ["Low Stock (≤5)", "Normal Stock"],
    datasets: [
      {
        data: [
          items.filter((i) => i.quantity <= 5).length,
          items.filter((i) => i.quantity > 5).length,
        ],
        backgroundColor: ["#e74c3c", "#27ae60"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📊 Inventory Dashboard</h2>

      {/* RESPONSIVE GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {/* BAR CHART */}
        <div style={cardStyle}>
          <h4 style={titleStyle}>Category Distribution</h4>
          <div style={{ height: 280 }}>
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>

        {/* PIE CHART */}
        <div style={cardStyle}>
          <h4 style={titleStyle}>Stock Status</h4>
          <div style={{ height: 280 }}>
            <Pie data={pieData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
<button
  onClick={() =>
    window.open("http://127.0.0.1:8000/api/health/export/csv/")
  }
>
⬇ Download CSV
</button>

/* 🔹 UI styles */
const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: 12,
  padding: 16,
  background: "#fff",
};

const titleStyle = {
  marginBottom: 10,
  fontSize: 16,
  fontWeight: "600",
};
