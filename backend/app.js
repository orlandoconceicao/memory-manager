require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const connectDatabase = require("./db/conn");
const memoryRoutes = require("./routes");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use("/memories", memoryRoutes);

app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError || error.message === "Formato de imagem inválido") {
    return res.status(400).json({ msg: error.message });
  }

  return next(error);
});

app.get("/", (req, res) => {
  res.json({ message: "Memories API" });
});

async function startServer() {
  try {
    await connectDatabase();
  } catch (error) {
    console.error(`Falha ao conectar ao MongoDB: ${error.message}`);
  }

  app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  });
}

startServer();
