import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };

    fetchUser();
  }, []);

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-4">
        {user ? `Welcome, ${user.user_metadata.full_name || user.email}!` : "Loading..."}
      </h1>
      <p className="text-gray-700 text-lg">Here’s your business dashboard overview.</p>
    </Layout>
  );
}