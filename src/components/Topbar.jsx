import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient.js";

export default function Topbar() {
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();
      setUserEmail(data?.user?.email ?? "");
    }
    loadUser();
  }, []);

  return (
    <header className="topbar">
      <h2>CRM Interno</h2>
      <div className="topbar-user">
        <span className="topbar-avatar">
          {userEmail ? userEmail.charAt(0).toUpperCase() : "U"}
        </span>
        <span className="topbar-email">{userEmail}</span>
      </div>
    </header>
  );
}
