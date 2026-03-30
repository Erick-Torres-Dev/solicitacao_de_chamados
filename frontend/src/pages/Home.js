import { useEffect, useState } from "react"
import { api } from "../services/api"
import FormularioChamado from "../components/FormularioChamado"

export default function Home() {
    const [chamados, setChamados] = useState([])

    const carregarChamados = async () => {
        const resposta = await api.get("/chamados")
        setChamados(resposta.data)
    }

    useEffect(() => {
        carregarChamados()
    }, [])

    // Atualizar status
    const resolverChamado = async (id) => {
        await api.put(`/chamados/${id}`, { status: "resolvido" })
        carregarChamados()
    }

    // Deletar
    const deletarChamado = async (id) => {
        await api.delete(`/chamados/${id}`)
        carregarChamados()
    }
    const atualizarStatus = async (id, novoStatus) => {
    await api.put(`/chamados/${id}`, { status: novoStatus })
    carregarChamados()
}

    return (
    <div className="container">
        <h1>Sistema de Chamados</h1>

        <FormularioChamado atualizarLista={carregarChamados} />

        <h2>Chamados registrados:</h2>

        <div className="lista">
            {chamados.map((chamado) => (
                <div className="card" key={chamado._id}>
                    <p><strong>Endereço:</strong> {chamado.endereco}</p>
                    <p><strong>Problema:</strong> {chamado.descricao}</p>

                   <p className={`status ${chamado.status}`}>
                        {chamado.status === "aberto" && "🔴 Aberto"}
                        {chamado.status === "em andamento" && "🟡 Em andamento"}
                        {chamado.status === "concluido" && "🟢 Concluído"}
                    </p>
                    <div className="botoes">
                      <select
                        value={chamado.status}
                             onChange={(e) => atualizarStatus(chamado._id, e.target.value)}
                                >
                        <option value="aberto">🔴 Demanda solicitada</option>
                         <option value="em andamento">🟡 Chamado em andamento</option>
                         <option value="concluido">🟢 Chamado Concluído</option>
                        </select>

                        <button
                            className="btn-deletar"
                            onClick={() => deletarChamado(chamado._id)}
                        >
                            Deletar
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
)
}