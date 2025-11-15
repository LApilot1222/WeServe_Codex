import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
        error
      } = await supabase.auth.getUser();
      console.log("🔐 Supabase auth check:", { user, error });
      setAuthenticated(!!user);
      setLoading(false);
    };    

    checkUser();
  }, []);

  if (loading) return <div className="text-center p-8">Checking session...</div>;

  return authenticated ? children : <Navigate to="/login" replace />;
}
