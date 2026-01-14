import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [editId, setEditId] = useState(null);

  const API_BASE = "http://127.0.0.1:8000/api/health/";

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE}items/`);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching:", error);
      alert("Backend not running OR CORS issue.");
    }
  };

  // Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { name, description, quantity };

    try {
      if (editId) {
        await axios.put(`${API_BASE}items/update/${editId}/`, data);
        setEditId(null);
      } else {
        await axios.post(`${API_BASE}items/add/`, data);
      }
      setName("");
      setDescription("");
      setQuantity("");
      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  // Edit
  const handleEdit = (item) => {
    setEditId(item.id);
    setName(item.name);
    setDescription(item.description);
    setQuantity(item.quantity);
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;

    await axios.delete(`${API_BASE}items/delete/${id}/`);
    fetchProducts();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>📦 Inventory Dashboard</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        /><br /><br />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        /><br /><br />

        <button type="submit">
          {editId ? "Update Item" : "Add Item"}
        </button>
      </form>

      <ul>
        {products.map((item) => (
          <li key={item.id}>
            <b>{item.name}</b> — Qty: {item.quantity}
            <br />
            {item.description && <i>{item.description}</i>}
            <br />
            <button onClick={() => handleEdit(item)}>✏ Edit</button>
            <button onClick={() => handleDelete(item.id)}>❌ Delete</button>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
