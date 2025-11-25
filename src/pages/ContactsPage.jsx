import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient.js";

const emptyForm = {
  nome: "",
  email: "",
  telefone: "",
  empresa: "",
  cargo: "",
  origem: "",
};

export default function ContactsPage() {
  const [contatos, setContatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadContatos() {
    setLoading(true);
    const { data, error } = await supabase
      .from("contatos")
      .select("*")
      .order("criado_em", { ascending: false });

    if (error) {
      console.error(error);
      setError("Erro ao carregar contatos.");
    } else {
      setContatos(data ?? []);
      setError("");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadContatos();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (editingId) {
        const { error } = await supabase
          .from("contatos")
          .update(form)
          .eq("id", editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("contatos").insert(form);
        if (error) throw error;
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadContatos();
    } catch (err) {
      console.error(err);
      setError("Erro ao salvar contato.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(contato) {
    setForm({
      nome: contato.nome ?? "",
      email: contato.email ?? "",
      telefone: contato.telefone ?? "",
      empresa: contato.empresa ?? "",
      cargo: contato.cargo ?? "",
      origem: contato.origem ?? "",
    });
    setEditingId(contato.id);
  }

  async function handleDelete(id) {
    if (!window.confirm("Tem certeza que deseja excluir este contato?")) return;
    const { error } = await supabase.from("contatos").delete().eq("id", id);
    if (error) {
      console.error(error);
      setError("Erro ao excluir contato.");
    } else {
      await loadContatos();
    }
  }

  function handleCancel() {
    setForm(emptyForm);
    setEditingId(null);
  }

  return (
    <div>
      <h1>Contatos</h1>
      <p>Cadastro de clientes, leads e prospects.</p>

      <section className="form-section">
        <h2>{editingId ? "Editar contato" : "Novo contato"}</h2>
        <form onSubmit={handleSubmit} className="grid-form">
          <label>
            Nome*
            <input
              name="nome"
              value={form.nome}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            E-mail
            <input name="email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            Telefone
            <input
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
            />
          </label>
          <label>
            Empresa
            <input
              name="empresa"
              value={form.empresa}
              onChange={handleChange}
            />
          </label>
          <label>
            Cargo
            <input name="cargo" value={form.cargo} onChange={handleChange} />
          </label>
          <label>
            Origem
            <input name="origem" value={form.origem} onChange={handleChange} />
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
        <h2>Lista de contatos</h2>
        {loading ? (
          <p>Carregando...</p>
        ) : contatos.length === 0 ? (
          <p>Nenhum contato cadastrado ainda.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Telefone</th>
                  <th>Empresa</th>
                  <th>Cargo</th>
                  <th>Origem</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {contatos.map((c) => (
                  <tr key={c.id}>
                    <td>{c.nome}</td>
                    <td>{c.email}</td>
                    <td>{c.telefone}</td>
                    <td>{c.empresa}</td>
                    <td>{c.cargo}</td>
                    <td>{c.origem}</td>
                    <td>
                      <button
                        className="btn-link"
                        type="button"
                        onClick={() => handleEdit(c)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn-link danger"
                        type="button"
                        onClick={() => handleDelete(c.id)}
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
