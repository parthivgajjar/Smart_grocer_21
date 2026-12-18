function TotalCard({ total, count }) {
  return (
    <div className="rounded-xl bg-green-600 p-5 text-white shadow">
      <p className="text-sm uppercase tracking-wide text-green-100">
        Total Shopping Amount
      </p>
      <p className="mt-1 text-3xl font-bold">₹{total.toFixed(2)}</p>
      <p className="mt-1 text-sm text-green-100">
        {count} {count === 1 ? "item" : "items"} in your list
      </p>
    </div>
  );
}

export default TotalCard;
