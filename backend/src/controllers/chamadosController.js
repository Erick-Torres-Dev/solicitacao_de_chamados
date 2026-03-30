const Chamado = require("../models/chamadoModel")

// Criar
exports.criarChamado = async (req, res) => {
    const { endereco, descricao } = req.body

    try {
        const novoChamado = new Chamado({ endereco, descricao })
        await novoChamado.save()
        res.status(201).json(novoChamado)
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao criar chamado" })
    }
}

// Listar
exports.listarChamados = async (req, res) => {
    try {
        const chamados = await Chamado.find().sort({ data: -1 })
        res.json(chamados)
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao buscar chamados" })
    }
}

// Atualizar (ex: marcar como resolvido)
exports.atualizarChamado = async (req, res) => {
    try {
        const chamado = await Chamado.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        res.json(chamado)
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao atualizar chamado" })
    }
}

// Deletar
exports.deletarChamado = async (req, res) => {
    try {
        await Chamado.findByIdAndDelete(req.params.id)
        res.json({ mensagem: "Chamado deletado" })
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao deletar chamado" })
    }
}