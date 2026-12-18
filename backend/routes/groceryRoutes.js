const express = require("express");
const {
  getItems,
  getTotal,
  createItem,
  updateItem,
  deleteItem,
} = require("../controllers/groceryController");

const router = express.Router();

// NOTE: "/total" must be written before "/:id", otherwise "total" is treated as an id
router.get("/total", getTotal);
router.get("/", getItems);
router.post("/", createItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

module.exports = router;
