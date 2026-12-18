import { useEffect, useState } from "react";

const categories = [
  "Fruits",
  "Vegetables",
  "Dairy",
  "Bakery",
  "Grains",
  "Snacks",
  "Beverages",
  "Household",
  "Other",
];

const emptyForm = { name: "", quantity: "", price: "", category: "" };

// Used for both "Add" and "Update". If editingItem is set, the form is in edit mode.
function GroceryForm({ onSave, editingItem, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  // When the user clicks "Edit", fill the form with that item's data
  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name,
        quantity: editingItem.quantity,
        price: editingItem.price,
        category: editingItem.category,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingItem]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const saved = await onSave({
      name: form.name.trim(),
      quantity: Number(form.quantity),
      price: Number(form.price),
      category: form.category,
    });
    if (saved) setForm(emptyForm); // clear form only if save was successful
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-white p-5 shadow"
    >
      <h2 className="mb-4 text-lg font-semibold text-gray-800">
        {editingItem ? "Update Item" : "Add New Item"}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm text-gray-600">Item Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Milk"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-600">Quantity</label>
          <input
            type="number"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            placeholder="e.g. 2"
            min="1"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-600">
            Price per unit (₹)
          </label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="e.g. 55"
            min="0"
            step="0.01"
            required
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm text-gray-600">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="rounded-lg bg-green-600 px-5 py-2 font-medium text-white hover:bg-green-700"
        >
          {editingItem ? "Update Item" : "Add Item"}
        </button>
        {editingItem && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg bg-gray-200 px-5 py-2 font-medium text-gray-700 hover:bg-gray-300"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default GroceryForm;
