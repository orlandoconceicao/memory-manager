const express = require("express");
const upload = require("./helpers/upload");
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

router.post("/", upload.single("image"), createMemory);
router.get("/", getMemories);
router.get("/:id", getMemoryById);
router.patch("/:id", upload.single("image"), updateMemory);
router.delete("/:id", deleteMemory);
router.patch("/favorite/:id", toggleFavorite);
router.patch("/:id/comment", addComment);

module.exports = router;
