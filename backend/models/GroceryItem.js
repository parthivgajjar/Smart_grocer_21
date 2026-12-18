const mongoose = require("mongoose");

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

// Schema = structure of one grocery document in MongoDB
const grocerySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: categories,
        message: "Please choose a valid category",
      },
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("GroceryItem", grocerySchema);
