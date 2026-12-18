import axios from "axios";

// Base URL comes from frontend/.env (VITE_API_URL)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const getItems = (search) => api.get("/items", { params: { search } });
export const getTotal = () => api.get("/items/total");
export const addItem = (data) => api.post("/items", data);
export const updateItem = (id, data) => api.put(`/items/${id}`, data);
export const deleteItem = (id) => api.delete(`/items/${id}`);
