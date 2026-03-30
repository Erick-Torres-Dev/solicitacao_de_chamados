const express = require("express")
const router = express.Router()
const controller = require("../controllers/chamadosController")

router.post("/", controller.criarChamado)
router.get("/", controller.listarChamados)
router.put("/:id", controller.atualizarChamado)
router.delete("/:id", controller.deletarChamado)

module.exports = router