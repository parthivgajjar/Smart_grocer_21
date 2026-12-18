import { useEffect, useState } from "react";
import {
  getItems,
  getTotal,
  addItem,
  updateItem,
  deleteItem,
} from "./api/groceryApi";
import GroceryForm from "./components/GroceryForm";
import GroceryList from "./components/GroceryList";
import SearchBar from "./components/SearchBar";
import TotalCard from "./components/TotalCard";

function App() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState({ total: 0, count: 0 });
  const [search, setSearch] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [error, setError] = useState("");

  // Get the list of items (filtered by the search text)
  const loadItems = async () => {
    try {
      const res = await getItems(search);
      setItems(res.data);
    } catch (err) {
      setError("Cannot load items. Is the backend running?");
    }
  };

  // Get the total amount of all items
  const loadTotal = async () => {
    try {
      const res = await getTotal();
      setTotal(res.data);
    } catch (err) {
      setError("Cannot load total. Is the backend running?");
    }
  };

  // Runs on first load and every time the search text changes
  useEffect(() => {
    loadItems();
  }, [search]);

  // Runs only once when the page loads
  useEffect(() => {
    loadTotal();
  }, []);

  // Add a new item OR update the item being edited
  // Returns true if saved so the form knows it can clear itself
  const handleSave = async (data) => {
    try {
      setError("");
      if (editingItem) {
        await updateItem(editingItem._id, data);
        setEditingItem(null);
      } else {
        await addItem(data);
      }
      await loadItems();
      await loadTotal();
      return true;
    } catch (err) {
      const message = err.response?.data?.message || "Could not save the item";
      setError(message);
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      setError("");
      await deleteItem(id);
      if (editingItem && editingItem._id === id) setEditingItem(null);
      await loadItems();
      await loadTotal();
    } catch (err) {
      setError("Could not delete the item");
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-green-700 py-5 text-center text-white shadow">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Smart Grocery Shopping List
        </h1>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
        {error && (
          <div className="rounded-lg bg-red-100 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <GroceryForm
              onSave={handleSave}
              editingItem={editingItem}
              onCancel={() => setEditingItem(null)}
            />
          </div>
          <div>
            <TotalCard total={total.total} count={total.count} />
          </div>
        </div>

        <SearchBar search={search} setSearch={setSearch} />

        <GroceryList
          items={items}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}

export default App;
