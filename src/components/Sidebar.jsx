import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient.js";

export default function Sidebar() {
  const navigate = useNavigate();

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-circle">C</div>
        <div>
          <h1 className="sidebar-title">CRM</h1>
          <p className="sidebar-subtitle">Sua Empresa</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/app/dashboard" className="sidebar-link">
          Dashboard
        </NavLink>
        <NavLink to="/app/contatos" className="sidebar-link">
          Contatos
        </NavLink>
        <NavLink to="/app/negocios" className="sidebar-link">
          Negócios
        </NavLink>
        <NavLink to="/app/atividades" className="sidebar-link">
          Atividades
        </NavLink>
        <NavLink to="/app/configuracoes" className="sidebar-link">
          Configurações
        </NavLink>
      </nav>

      <button onClick={handleLogout} className="sidebar-logout">
        Sair
      </button>
    </aside>
  );
}
