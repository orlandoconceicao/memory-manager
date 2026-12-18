const Memory = require("../models/Memory");
const fs = require("fs");
const path = require("path");

function removeOldImage(memory) {
  if (!memory?.src) return;

  const imagePath = path.join(__dirname, "..", "public", memory.src);

  fs.unlink(imagePath, (error) => {
    if (error && error.code !== "ENOENT") {
      console.error(`Falha ao remover imagem antiga: ${error.message}`);
    }
  });
}

async function createMemory(req, res) {
  try {
    const { title, description } = req.body;
    const src = req.file ? `images/${req.file.filename}` : null;

    if (!title || !src || !description) {
      return res.status(400).json({
        msg: "Por favor, preencha título, descrição e imagem.",
      });
    }

    const memory = await Memory.create({ title, src, description });
    return res.status(201).json({ msg: "Memória criada com sucesso!", memory });
  } catch (error) {
    return res.status(500).json({ msg: "Por favor, tente novamente" });
  }
}

async function getMemories(req, res) {
  try {
    const memories = await Memory.find();
    return res.json(memories);
  } catch (error) {
    return res.status(500).json({ msg: "Por favor, tente novamente" });
  }
}

async function getMemoryById(req, res) {
  try {
    const memory = await Memory.findById(req.params.id);

    if (!memory) {
      return res.status(404).json({ msg: "Memória não encontrada!" });
    }

    return res.json(memory);
  } catch (error) {
    return res.status(500).json({ msg: "Por favor, tente novamente" });
  }
}

async function updateMemory(req, res) {
  try {
    const updateData = {};

    if (req.body.title) updateData.title = req.body.title;
    if (req.body.description) updateData.description = req.body.description;
    if (req.file) updateData.src = `images/${req.file.filename}`;

    const oldMemory = await Memory.findById(req.params.id);

    if (!oldMemory) {
      return res.status(404).json({ msg: "Memória não encontrada!" });
    }

    const memory = await Memory.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (req.file) removeOldImage(oldMemory);

    return res.json(memory);
  } catch (error) {
    return res.status(500).json({ msg: "Por favor, tente novamente" });
  }
}

async function deleteMemory(req, res) {
  try {
    const memory = await Memory.findByIdAndDelete(req.params.id);

    if (!memory) {
      return res.status(404).json({ msg: "Memória não encontrada!" });
    }

    removeOldImage(memory);

    return res.json({ msg: "Memória excluída" });
  } catch (error) {
    return res.status(500).json({ msg: "Por favor, tente novamente" });
  }
}

async function toggleFavorite(req, res) {
  try {
    const memory = await Memory.findById(req.params.id);

    if (!memory) {
      return res.status(404).json({ msg: "Memória não encontrada!" });
    }

    memory.favorite = !memory.favorite;
    await memory.save();

    return res.json({ msg: "Favorito atualizado", memory });
  } catch (error) {
    return res.status(500).json({ msg: "Por favor, tente novamente" });
  }
}

async function addComment(req, res) {
  try {
    const { name, text } = req.body;

    if (!name || !text) {
      return res.status(400).json({
        msg: "Por favor, preencha o nome e o comentário.",
      });
    }

    const memory = await Memory.findById(req.params.id);

    if (!memory) {
      return res.status(404).json({ msg: "Memória não encontrada!" });
    }

    memory.comments.push({ name, text });
    await memory.save();

    return res.json({ msg: "Comentário adicionado!", memory });
  } catch (error) {
    return res.status(500).json({ msg: "Por favor, tente novamente" });
  }
}

module.exports = {
  createMemory,
  getMemories,
  getMemoryById,
  updateMemory,
  deleteMemory,
  toggleFavorite,
  addComment,
};
