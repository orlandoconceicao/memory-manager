const express = require("express");
const {
  createMemory,
  getMemories,
  getMemoryById,
  updateMemory,
  deleteMemory,
  toggleFavorite,
  addComment,
} = require("./controllers/MemoryController");

const router = express.Router();

router.post("/", createMemory);
router.get("/", getMemories);
router.get("/:id", getMemoryById);
router.patch("/:id", updateMemory);
router.delete("/:id", deleteMemory);
router.patch("/favorite/:id", toggleFavorite);
router.patch("/:id/comment", addComment);

module.exports = router;
