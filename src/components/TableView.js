// src/components/TableView.js
import React, { useEffect, useState } from "react";
import { getItems, updateItem, deleteItem } from "../api";

export default function TableView() {
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", quantity: "", description: "" });

  useEffect(() => { load(); }, []);

  const load = async () => {
    const res = await getItems();
    setItems(res.data || []);
  };

  const handleEdit = (it) => {
    setEditingId(it.id);
    setEditForm({
      name: it.name,
      quantity: it.quantity,
      description: it.description || ""
    });
  };

  const saveEdit = async () => {
    await updateItem(editingId, editForm);
    setEditingId(null);
    load();
  };

  const remove = async (id) => {
    // eslint-disable-next-line no-restricted-globals
    if (window.confirm("Delete item?")) {
      await deleteItem(id);
      load();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📋 Table View</h2>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 10 }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th>ID</th><th>Name</th><th>Qty</th><th>Description</th><th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((it) => (
            <tr key={it.id}>
              <td>{it.id}</td>

              {/* NAME */}
              <td>
                {editingId === it.id ? (
                  <input value={editForm.name}
                         onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                ) : it.name}
              </td>

              {/* QUANTITY */}
              <td>
                {editingId === it.id ? (
                  <input type="number" value={editForm.quantity}
                         onChange={(e) => setEditForm({ ...editForm, quantity: e.target.value })} />
                ) : it.quantity}
              </td>

              {/* DESCRIPTION */}
              <td>
                {editingId === it.id ? (
                  <input value={editForm.description}
                         onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
                ) : it.description}
              </td>

              <td>
                {editingId === it.id ? (
                  <>
                    <button onClick={saveEdit}>Save</button>
                    <button onClick={() => setEditingId(null)} style={{ marginLeft: 8 }}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(it)}>Edit</button>
                    <button onClick={() => remove(it.id)} style={{ marginLeft: 8 }}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
