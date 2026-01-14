import React, { useEffect, useState } from "react";
import { getItems, addItem, updateItem, deleteItem } from "../api";

export default function AdminPanel() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    description: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getItems();
    setItems(res.data || []);
  };

  const save = async () => {
    if (!form.name || !form.quantity) return;

    if (editId) {
      await updateItem(editId, form);
    } else {
      await addItem(form);
    }

    setForm({ name: "", quantity: "", description: "" });
    setEditId(null);
    load();
  };

  const remove = async (id) => {
    if (window.confirm("Delete item?")) {
      await deleteItem(id);
      load();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🔐 Admin Panel</h2>
      <p style={{ color: "#555" }}>Full control over inventory</p>

      <div style={{ display: "flex", gap: 20 }}>
        {/* FORM */}
        <div style={{ width: "30%" }}>
          <h4>{editId ? "Edit Item" : "Add Item"}</h4>

          <input
            style={{ width: "100%", marginBottom: 10 }}
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            style={{ width: "100%", marginBottom: 10 }}
            type="number"
            placeholder="Quantity"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />

          <textarea
            style={{ width: "100%", marginBottom: 10 }}
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <button onClick={save}>
            {editId ? "Save Changes" : "Create Item"}
          </button>
        </div>

        {/* TABLE */}
        <div style={{ width: "70%" }}>
          <h4>Items List</h4>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1px solid #ddd",
            }}
          >
            <thead style={{ background: "#f2f2f2" }}>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Qty</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {items.map((i) => (
                <tr key={i.id}>
                  <td>{i.id}</td>
                  <td>{i.name}</td>
                  <td
                    style={{
                      color: i.quantity <= 5 ? "red" : "black",
                      fontWeight: i.quantity <= 5 ? "bold" : "normal",
                    }}
                  >
                    {i.quantity}
                  </td>
                  <td>{i.description}</td>
                  <td>
                    <button
                      onClick={() => {
                        setEditId(i.id);
                        setForm({
                          name: i.name,
                          quantity: i.quantity,
                          description: i.description || "",
                        });
                      }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => remove(i.id)}
                      style={{ marginLeft: 8 }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              <button
  onClick={() =>
    window.open("http://127.0.0.1:8000/api/health/export/csv/")
  }
>
⬇ Download CSV
</button>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
