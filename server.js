// 🔹 Importando pacotes
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;


// 🔹 Middlewares
app.use(cors()); // permite qualquer origem (resolve o erro de CORS)
app.use(express.json()); // permite receber JSON
app.use(express.urlencoded({ extended: true })); // permite receber dados de formulário

// 🔹 "Banco de dados" em memória
let dadosFormulario = [];

// 🔹 Rota raiz
app.get("/", (req, res) => {
  res.send("🔥 API do formulário rodando! Use /enviar para enviar dados e /formularios para listar.");
});

// 🔹 Rota para receber dados do formulário
app.post("/enviar", (req, res) => {
  const { nome, email, mensagem } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ error: "Nome e email são obrigatórios!" });
  }

  dadosFormulario.push({ nome, email, mensagem });
  console.log("📩 Novo formulário:", { nome, email, mensagem });

  res.json({ status: "sucesso", message: "Dados recebidos com sucesso!" });
});

// 🔹 Rota para listar todos os formulários
app.get("/formularios", (req, res) => {
  res.json(dadosFormulario);
});

// 🔹 Inicia o servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
});

