function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search items by name..."
      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
    />
  );
}

export default SearchBar;
