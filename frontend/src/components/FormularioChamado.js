import { useState } from "react"
import { api } from "../services/api"

export default function FormularioChamado({ atualizarLista }) {
    const [endereco, setEndereco] = useState("")
    const [descricao, setDescricao] = useState("")
    const [mensagem, setMensagem] = useState("")
    const [tipoMensagem, setTipoMensagem] = useState("") // sucesso ou erro

    const enviarChamado = async (e) => {
        e.preventDefault()

        // 🔴 VALIDAÇÃO
        if (!endereco.trim() || !descricao.trim()) {
            setMensagem("Preencha o endereço e a descrição do problema!")
            setTipoMensagem("erro")
            return
        }

        try {
            await api.post("/chamados", {
                endereco,
                descricao
            })

            // 🟢 SUCESSO
            setMensagem("Chamado enviado com sucesso!")
            setTipoMensagem("sucesso")

            setEndereco("")
            setDescricao("")

            if (atualizarLista) {
                atualizarLista()
            }

        } catch (erro) {
            setMensagem("Erro ao enviar chamado.")
            setTipoMensagem("erro")
        }
    }

    return (
        <form onSubmit={enviarChamado}>
            
            {/* 💬 MENSAGEM VISUAL */}
            {mensagem && (
                <div className={`mensagem ${tipoMensagem}`}>
                    {mensagem}
                </div>
            )}

            <input
                placeholder="Confirme o endereço da solicitação"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
            />

            <textarea
                placeholder="Descreva o problema"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
            />

            <button type="submit">Enviar</button>
        </form>
    )
}