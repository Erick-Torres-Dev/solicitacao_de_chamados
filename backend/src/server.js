require("dotenv").config();

const express = require("express");
const cors = require("cors");
const conectarBanco = require("./config/banco");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// função principal
async function startServer() {
  // conecta no banco primeiro
  await conectarBanco();

  // rotas
  const chamadasRoutes = require("./routes/chamadosRoutes");
  app.use("/api/chamados", chamadasRoutes);

  // rota teste (boa prática)
  app.get("/", (req, res) => {
    res.send("API de chamados rodando");
  });

  // iniciar servidor
  app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`);
  });
}

// iniciar aplicação
startServer();