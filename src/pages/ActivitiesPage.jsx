import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient.js";

const emptyActivity = {
  tipo: "Ligação",
  descricao: "",
  data: "",
  status: "Pendente",
  responsavel: "",
  contato_id: "",
  negocio_id: "",
};

export default function ActivitiesPage() {
  const [atividades, setAtividades] = useState([]);
  const [contatos, setContatos] = useState([]);
  const [negocios, setNegocios] = useState([]);
  const [form, setForm] = useState(emptyActivity);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    const [atividadesRes, contatosRes, negociosRes] = await Promise.all([
      supabase
        .from("atividades")
        .select("*, contatos(nome), negocios(titulo)")
        .order("data", { ascending: false }),
      supabase.from("contatos").select("id, nome").order("nome"),
      supabase.from("negocios").select("id, titulo").order("criado_em", {
        ascending: false,
      }),
    ]);

    if (atividadesRes.error || contatosRes.error || negociosRes.error) {
      console.error(atividadesRes.error || contatosRes.error || negociosRes.error);
      setError("Erro ao carregar dados.");
    } else {
      setAtividades(atividadesRes.data ?? []);
      setContatos(contatosRes.data ?? []);
      setNegocios(negociosRes.data ?? []);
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
      data: form.data || null,
      contato_id: form.contato_id || null,
      negocio_id: form.negocio_id || null,
    };

    try {
      if (editingId) {
        const { error } = await supabase
          .from("atividades")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("atividades").insert(payload);
        if (error) throw error;
      }
      setForm(emptyActivity);
      setEditingId(null);
      await loadData();
    } catch (err) {
      console.error(err);
      setError("Erro ao salvar atividade.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(a) {
    setForm({
      tipo: a.tipo ?? "Ligação",
      descricao: a.descricao ?? "",
      data: a.data ?? "",
      status: a.status ?? "Pendente",
      responsavel: a.responsavel ?? "",
      contato_id: a.contato_id ?? "",
      negocio_id: a.negocio_id ?? "",
    });
    setEditingId(a.id);
  }

  async function handleDelete(id) {
    if (!window.confirm("Tem certeza que deseja excluir esta atividade?")) return;
    const { error } = await supabase.from("atividades").delete().eq("id", id);
    if (error) {
      console.error(error);
      setError("Erro ao excluir atividade.");
    } else {
      await loadData();
    }
  }

  function handleCancel() {
    setForm(emptyActivity);
    setEditingId(null);
  }

  const tipos = ["Ligação", "Reunião", "Visita", "E-mail", "Outro"];
  const statusList = ["Pendente", "Concluída", "Cancelada"];

  return (
    <div>
      <h1>Atividades</h1>
      <p>Agenda comercial (ligações, visitas, follow-ups).</p>

      <section className="form-section">
        <h2>{editingId ? "Editar atividade" : "Nova atividade"}</h2>
        <form onSubmit={handleSubmit} className="grid-form">
          <label>
            Tipo
            <select name="tipo" value={form.tipo} onChange={handleChange}>
              {tipos.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label>
            Descrição
            <input
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
            />
          </label>
          <label>
            Data
            <input
              name="data"
              type="date"
              value={form.data ?? ""}
              onChange={handleChange}
            />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              {statusList.map((s) => (
                <option key={s} value={s}>
                  {s}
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
            Negócio
            <select
              name="negocio_id"
              value={form.negocio_id}
              onChange={handleChange}
            >
              <option value="">Sem negócio vinculado</option>
              {negocios.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.titulo}
                </option>
              ))}
            </select>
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
        <h2>Agenda</h2>
        {loading ? (
          <p>Carregando...</p>
        ) : atividades.length === 0 ? (
          <p>Nenhuma atividade cadastrada.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Tipo</th>
                  <th>Descrição</th>
                  <th>Contato</th>
                  <th>Negócio</th>
                  <th>Status</th>
                  <th>Responsável</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {atividades.map((a) => (
                  <tr key={a.id}>
                    <td>
                      {a.data
                        ? new Date(a.data).toLocaleDateString("pt-BR")
                        : "-"}
                    </td>
                    <td>{a.tipo}</td>
                    <td>{a.descricao}</td>
                    <td>{a.contatos?.nome ?? "-"}</td>
                    <td>{a.negocios?.titulo ?? "-"}</td>
                    <td>{a.status}</td>
                    <td>{a.responsavel}</td>
                    <td>
                      <button
                        className="btn-link"
                        type="button"
                        onClick={() => handleEdit(a)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn-link danger"
                        type="button"
                        onClick={() => handleDelete(a.id)}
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
