import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient.js";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    contatos: 0,
    negocios: 0,
    atividadesHoje: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      setLoading(true);

      const [{ count: contatos }, { count: negocios }, { count: atividadesHoje }] =
        await Promise.all([
          supabase.from("contatos").select("*", { count: "exact", head: true }),
          supabase.from("negocios").select("*", { count: "exact", head: true }),
          supabase
            .from("atividades")
            .select("*", { count: "exact", head: true })
            .eq("data", new Date().toISOString().slice(0, 10)),
        ]).then((results) => results.map((r) => r ?? { count: 0 }));

      setStats({
        contatos: contatos ?? 0,
        negocios: negocios ?? 0,
        atividadesHoje: atividadesHoje ?? 0,
      });
      setLoading(false);
    }

    loadStats();
  }, []);

  if (loading) {
    return (
      <div>
        <h1>Dashboard</h1>
        <p>Carregando indicadores...</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Visão geral rápida do funil comercial.</p>

      <div className="cards-grid">
        <div className="card">
          <p className="card-label">Contatos cadastrados</p>
          <p className="card-number">{stats.contatos}</p>
        </div>
        <div className="card">
          <p className="card-label">Negócios em aberto</p>
          <p className="card-number">{stats.negocios}</p>
        </div>
        <div className="card">
          <p className="card-label">Atividades de hoje</p>
          <p className="card-number">{stats.atividadesHoje}</p>
        </div>
      </div>
    </div>
  );
}
