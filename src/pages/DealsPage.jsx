import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient.js";

const emptyDeal = {
  titulo: "",
  valor: "",
  etapa: "Novo",
  responsavel: "",
  contato_id: "",
  previsao_fechamento: "",
};

export default function DealsPage() {
  const [negocios, setNegocios] = useState([]);
  const [contatos, setContatos] = useState([]);
  const [form, setForm] = useState(emptyDeal);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    const [negociosRes, contatosRes] = await Promise.all([
      supabase
        .from("negocios")
        .select("*, contatos(nome)")
        .order("criado_em", { ascending: false }),
      supabase.from("contatos").select("id, nome").order("nome"),
    ]);

    if (negociosRes.error || contatosRes.error) {
      console.error(negociosRes.error || contatosRes.error);
      setError("Erro ao carregar dados.");
    } else {
      setNegocios(negociosRes.data ?? []);
      setContatos(contatosRes.data ?? []);
      setError("");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      valor: form.valor ? Number(form.valor) : null,
      contato_id: form.contato_id || null,
      previsao_fechamento: form.previsao_fechamento || null,
    };

    try {
      if (editingId) {
        const { error } = await supabase
          .from("negocios")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("negocios").insert(payload);
        if (error) throw error;
      }
      setForm(emptyDeal);
      setEditingId(null);
      await loadData();
    } catch (err) {
      console.error(err);
      setError("Erro ao salvar negócio.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(negocio) {
    setForm({
      titulo: negocio.titulo ?? "",
      valor: negocio.valor ?? "",
      etapa: negocio.etapa ?? "Novo",
      responsavel: negocio.responsavel ?? "",
      contato_id: negocio.contato_id ?? "",
      previsao_fechamento: negocio.previsao_fechamento ?? "",
    });
    setEditingId(negocio.id);
  }

  async function handleDelete(id) {
    if (!window.confirm("Tem certeza que deseja excluir este negócio?")) return;
    const { error } = await supabase.from("negocios").delete().eq("id", id);
    if (error) {
      console.error(error);
      setError("Erro ao excluir negócio.");
    } else {
      await loadData();
    }
  }

  function handleCancel() {
    setForm(emptyDeal);
    setEditingId(null);
  }

  const etapas = ["Novo", "Contato feito", "Proposta enviada", "Fechamento", "Perdido"];

  return (
    <div>
      <h1>Negócios</h1>
      <p>Controle do funil de vendas.</p>

      <section className="form-section">
        <h2>{editingId ? "Editar negócio" : "Novo negócio"}</h2>
        <form onSubmit={handleSubmit} className="grid-form">
          <label>
            Título*
            <input
              name="titulo"
              value={form.titulo}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Valor (R$)
            <input
              name="valor"
              type="number"
              step="0.01"
              value={form.valor}
              onChange={handleChange}
            />
          </label>
          <label>
            Etapa
            <select name="etapa" value={form.etapa} onChange={handleChange}>
              {etapas.map((etapa) => (
                <option key={etapa} value={etapa}>
                  {etapa}
                </option>
              ))}
            </select>
          </label>
          <label>
            Responsável
            <input
              name="responsavel"
              value={form.responsavel}
              onChange={handleChange}
            />
          </label>
          <label>
            Contato
            <select
              name="contato_id"
              value={form.contato_id}
              onChange={handleChange}
            >
              <option value="">Sem contato vinculado</option>
              {contatos.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </label>
          <label>
            Previsão de fechamento
            <input
              name="previsao_fechamento"
              type="date"
              value={form.previsao_fechamento ?? ""}
              onChange={handleChange}
            />
          </label>

          {error && <p className="error-text">{error}</p>}

          <div className="form-actions">
            {editingId && (
              <button type="button" className="btn-secondary" onClick={handleCancel}>
                Cancelar
              </button>
            )}
            <button type="submit" disabled={saving}>
              {saving ? "Salvando..." : editingId ? "Atualizar" : "Salvar"}
            </button>
          </div>
        </form>
      </section>

      <section>
        <h2>Pipeline</h2>
        {loading ? (
          <p>Carregando...</p>
        ) : negocios.length === 0 ? (
          <p>Nenhum negócio cadastrado.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Contato</th>
                  <th>Valor</th>
                  <th>Etapa</th>
                  <th>Responsável</th>
                  <th>Previsão</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {negocios.map((n) => (
                  <tr key={n.id}>
                    <td>{n.titulo}</td>
                    <td>{n.contatos?.nome ?? "-"}</td>
                    <td>
                      {n.valor != null
                        ? n.valor.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          })
                        : "-"}
                    </td>
                    <td>{n.etapa}</td>
                    <td>{n.responsavel}</td>
                    <td>
                      {n.previsao_fechamento
                        ? new Date(n.previsao_fechamento).toLocaleDateString("pt-BR")
                        : "-"}
                    </td>
                    <td>
                      <button
                        className="btn-link"
                        type="button"
                        onClick={() => handleEdit(n)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn-link danger"
                        type="button"
                        onClick={() => handleDelete(n.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
