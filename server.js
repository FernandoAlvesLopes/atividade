const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let avisos = [];

// listar avisos
app.get("/avisos", (req, res) => {
  res.json(avisos);
});

// criar aviso
app.post("/avisos", (req, res) => {
  const texto = req.body.texto;

  if (!texto) {
    return res.status(400).json({ erro: "Texto obrigatório" });
  }

  const novoAviso = {
    id: Date.now(),
    texto
  };

  avisos.push(novoAviso);
  res.json(novoAviso);
});

// limpar avisos
app.delete("/avisos", (req, res) => {
  avisos = [];
  res.json({ message: "Lista limpa com sucesso" });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});