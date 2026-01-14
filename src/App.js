// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import CardDashboard from "./components/CardDashboard";
import TableView from "./components/TableView";
import MinimalUI from "./components/MinimalUI";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 10, display: "flex", gap: 10 }}>
        <Link to="/card">Card</Link>
        <Link to="/table">Table</Link>
        <Link to="/minimal">Minimal</Link>
        <Link to="/admin">Admin</Link>
      </div>

      <Routes>
        <Route path="/" element={<CardDashboard />} />
        <Route path="/card" element={<CardDashboard />} />
        <Route path="/table" element={<TableView />} />
        <Route path="/minimal" element={<MinimalUI />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  );
}
