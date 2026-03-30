const mongoose = require("mongoose")

const chamadoSchema = new mongoose.Schema({
    endereco: String,
    descricao: String,
    status: {
        type: String,
        default: "aberto"
    },
    data: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("Chamado", chamadoSchema)