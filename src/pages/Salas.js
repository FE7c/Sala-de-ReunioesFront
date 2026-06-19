import { useEffect, useState } from "react";
import { getSalas, criarSala, atualizarSala, deletarSala } from "../service/api";
import "./Salas.css";

function Salas({ token }) {
  const [salas, setSalas] = useState([]);
  const [nome, setNome] = useState("");
  const [capacidade, setCapacidade] = useState("");
  const [possuiProjetor, setPossuiProjetor] = useState(false);
  const [editandoId, setEditandoId] = useState(null);

  async function carregarSalas() {
    const data = await getSalas(token);
    setSalas(data);
  }

  function limparFormulario() {
    setNome("");
    setCapacidade("");
    setPossuiProjetor(false);
    setEditandoId(null);
  }

  async function salvar() {
    const sala = {
      nome,
      capacidade: parseInt(capacidade),
      possuiProjetor
    };

    if (editandoId) {
      await atualizarSala(token, editandoId, sala);
    } else {
      await criarSala(token, sala);
    }

    limparFormulario();
    carregarSalas();
  }

  function editar(sala) {
    setEditandoId(sala.id);
    setNome(sala.nome);
    setCapacidade(String(sala.capacidade));
    setPossuiProjetor(sala.possuiProjetor);
  }

  async function excluir(id) {
    await deletarSala(token, id);
    carregarSalas();
  }

  useEffect(() => {
    carregarSalas();
  }, []);

  return (
  <div className="salas-container">
    <h2>Salas</h2>

    <div className="form-card">
      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="number"
        placeholder="Capacidade"
        value={capacidade}
        onChange={(e) => setCapacidade(e.target.value)}
      />

      <label>
        Projetor
        <input
        type="checkbox"
        checked={possuiProjetor}
        onChange={(e) => setPossuiProjetor(e.target.checked)}
            />
        </label>

      <button onClick={salvar}>
        {editandoId ? "Salvar edição" : "Criar"}
      </button>

      {editandoId && (
        <button className="cancelar" onClick={limparFormulario}>
          Cancelar
        </button>
      )}
    </div>

    <ul className="lista-salas">
      {salas.map((s) => (
        <li key={s.id}>
          <span>
            {s.nome} - {s.capacidade} pessoas - {s.possuiProjetor ? "📽️ Com projetor" : "❌ Sem projetor"}
          </span>

          <div className="acoes">
            <button onClick={() => editar(s)}>Editar</button>
            <button onClick={() => excluir(s.id)}>Excluir</button>
          </div>
        </li>
      ))}
    </ul>
  </div>
);
}

export default Salas;