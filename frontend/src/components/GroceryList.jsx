function GroceryList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-gray-500 shadow">
        No grocery items found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Qty</th>
            <th className="px-4 py-3">Price (₹)</th>
            <th className="px-4 py-3">Subtotal (₹)</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id} className="border-t border-gray-100">
              <td className="px-4 py-3 font-medium text-gray-800">
                {item.name}
              </td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
                  {item.category}
                </span>
              </td>
              <td className="px-4 py-3">{item.quantity}</td>
              <td className="px-4 py-3">{item.price.toFixed(2)}</td>
              <td className="px-4 py-3">
                {(item.quantity * item.price).toFixed(2)}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => onEdit(item)}
                    className="rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(item._id)}
                    className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GroceryList;
