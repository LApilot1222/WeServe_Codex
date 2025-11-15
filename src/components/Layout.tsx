import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function Layout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 space-y-6">
        <h1 className="text-2xl font-bold text-blue-600">WeServe Pro</h1>
        <nav className="flex flex-col space-y-2">
          <Link to="/dashboard" className="text-gray-700 hover:text-blue-500">
            📊 Dashboard
          </Link>
          <Link to="/clients" className="text-gray-700 hover:text-blue-500">
            👥 Clients
          </Link>
          <Link to="/settings" className="text-gray-700 hover:text-blue-500">
            ⚙️ Settings
          </Link>
        </nav>
        <button
          onClick={handleLogout}
          className="mt-auto bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Log Out
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}