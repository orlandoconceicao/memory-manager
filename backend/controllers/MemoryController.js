const Memory = require("../models/Memory");

async function createMemory(req, res) {
  try {
    const { title, src, description } = req.body;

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
    if (req.body.src) updateData.src = req.body.src;
    if (req.body.description) updateData.description = req.body.description;

    const memory = await Memory.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!memory) {
      return res.status(404).json({ msg: "Memória não encontrada!" });
    }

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
