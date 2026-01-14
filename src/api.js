import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/health/",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getItems = () => api.get("items/");
export const addItem = (data) => api.post("items/add/", data);
export const updateItem = (id, data) => api.put(`items/update/${id}/`, data);
export const deleteItem = (id) => api.delete(`items/delete/${id}/`);
export const lowStock = () => api.get("items/low-stock/");

export default api;
