const GroceryItem = require("../models/GroceryItem");

// Sends a proper error response depending on the type of error
const handleError = (res, error) => {
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid item id" });
  }
  console.error(error);
  return res.status(500).json({ message: "Server error" });
};

// GET /api/items?search=milk  -> all items (optionally filtered by name)
const getItems = async (req, res) => {
  try {
    const filter = {};
    if (req.query.search && req.query.search.trim() !== "") {
      // escape special regex characters so the search is safe
      const text = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.name = { $regex: text, $options: "i" }; // i = case-insensitive
    }
    const items = await GroceryItem.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    handleError(res, error);
  }
};

// GET /api/items/total -> total shopping amount of all items
const getTotal = async (req, res) => {
  try {
    const result = await GroceryItem.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: { $multiply: ["$quantity", "$price"] } },
          count: { $sum: 1 },
        },
      },
    ]);
    if (result.length === 0) {
      return res.json({ total: 0, count: 0 });
    }
    res.json({ total: result[0].total, count: result[0].count });
  } catch (error) {
    handleError(res, error);
  }
};

// POST /api/items -> add a new item
const createItem = async (req, res) => {
  try {
    const { name, quantity, price, category } = req.body;
    const item = await GroceryItem.create({ name, quantity, price, category });
    res.status(201).json(item);
  } catch (error) {
    handleError(res, error);
  }
};

// PUT /api/items/:id -> update an item
const updateItem = async (req, res) => {
  try {
    const { name, quantity, price, category } = req.body;
    const item = await GroceryItem.findByIdAndUpdate(
      req.params.id,
      { name, quantity, price, category },
      { new: true, runValidators: true } // return updated doc + validate
    );
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.json(item);
  } catch (error) {
    handleError(res, error);
  }
};

// DELETE /api/items/:id -> delete an item
const deleteItem = async (req, res) => {
  try {
    const item = await GroceryItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { getItems, getTotal, createItem, updateItem, deleteItem };
