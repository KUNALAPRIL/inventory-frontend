// src/components/MinimalUI.js
import React, { useState, useEffect } from "react";
import { getItems, addItem, updateItem, deleteItem } from "../api";

const CATEGORIES = ["Tablet", "Syrup", "Injection", "Ointment", "Other"];

export default function MinimalUI() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    description: "",
    category: "Other",
  });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getItems();
    setItems(res.data || []);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (editId) await updateItem(editId, form);
    else await addItem(form);

    setForm({ name: "", quantity: "", description: "", category: "Other" });
    setEditId(null);
    load();
  };

  const remove = async (id) => {
    if (window.confirm("Delete item?")) {
      await deleteItem(id);
      load();
    }
  };

  const startEdit = (i) => {
    setEditId(i.id);
    setForm(i);
  };

  const filteredItems = items.filter((i) => {
    const matchName = i.name.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      filterCategory === "All" || i.category === filterCategory;
    return matchName && matchCat;
  });

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "auto" }}>
      <h2>🧾 Inventory</h2>

      {/* SEARCH + FILTER */}
      <div style={{ display: "flex", gap: 10 }}>
        <input
          placeholder="Search medicine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1 }}
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option>All</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* FORM */}
      <form onSubmit={submit} style={{ display: "grid", gap: 8, marginTop: 12 }}>
        <input
          placeholder="Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          placeholder="Quantity"
          required
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">
          {editId ? "Update Item" : "Add Item"}
        </button>
      </form>

      {/* LIST */}
      <ul style={{ marginTop: 20, padding: 0 }}>
        {filteredItems.map((i) => (
          <li
            key={i.id}
            style={{
              listStyle: "none",
              padding: 12,
              border: "1px solid #ddd",
              marginBottom: 8,
              background: i.quantity <= 5 ? "#fff0f0" : "#fafafa",
            }}
          >
            <b>{i.name}</b> ({i.category}) — Qty {i.quantity}
            <div>{i.description}</div>

            <button onClick={() => startEdit(i)}>Edit</button>
            <button onClick={() => remove(i.id)} style={{ marginLeft: 8 }}>
              Delete
            </button>
            { i.is_expired && (
  <div style={{ color: "red", fontWeight: "bold" }}>
    ❌ Expired
  </div>
)}
          </li>
        ))}
      </ul>
    </div>
  );
}
