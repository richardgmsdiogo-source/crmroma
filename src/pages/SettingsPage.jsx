import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient.js";

export default function SettingsPage() {
  const [profile, setProfile] = useState({ name: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const { data } = await supabase.auth.getUser();
      const user = data?.user;
      setProfile({ name: user?.user_metadata?.name ?? "" });
      setLoading(false);
    }
    loadProfile();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const { data } = await supabase.auth.getUser();
    const user = data?.user;

    if (user) {
      await supabase.auth.updateUser({
        data: { name: profile.name },
      });
      setMessage("Perfil atualizado.");
    }

    setSaving(false);
  }

  if (loading) {
    return <p>Carregando...</p>;
  }

  return (
    <div>
      <h1>Configurações</h1>
      <p>Ajustes básicos do usuário logado.</p>

      <form onSubmit={handleSubmit} className="form-vertical">
        <label>
          Nome para exibição
          <input
            value={profile.name}
            onChange={(e) =>
              setProfile((prev) => ({ ...prev, name: e.target.value }))
            }
          />
        </label>
        <button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Salvar"}
        </button>
      </form>

      {message && <p className="success-text">{message}</p>}
    </div>
  );
}
