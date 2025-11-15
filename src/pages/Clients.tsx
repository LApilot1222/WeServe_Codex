import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabaseClient";

export default function Clients() {
  const [clients, setClients] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isProspect, setIsProspect] = useState(false);

  const fetchClients = async () => {
    const { data, error } = await supabase.from("clients").select("*");
    if (!error) setClients(data || []);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Submitting form with:", { name, email, phone, isProspect });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    console.error("No user found — cannot add client");
    return;
  }

  const { data, error } = await supabase
    .from("clients")
    .insert([
      {
        user_id: user.id,
        name,
        email,
        phone,
        is_prospect: isProspect,
      },
    ])
    .select(); // include .select() if you want the inserted data back

  console.log("Insert data:", data);
  console.log("Insert error:", error);

  if (error) {
    alert("Add client failed: " + error.message);
  } else {
    setName("");
    setEmail("");
    setPhone("");
    setIsProspect(false);
    fetchClients();
  }
};

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">👥 Clients</h1>

      {/* Add Client Form */}
      <form onSubmit={handleAddClient} className="bg-white p-6 rounded shadow mb-6 space-y-4">
  <input
    type="text"
    placeholder="Client Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="w-full border p-2 rounded"
    required
  />

  <input
    type="email"
    placeholder="Email (optional)"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full border p-2 rounded"
  />

  <input
    type="text"
    placeholder="Phone (optional)"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    className="w-full border p-2 rounded"
  />

  {/* 👇 Prospect checkbox */}
  <label className="flex items-center space-x-2">
    <input
      type="checkbox"
      checked={isProspect}
      onChange={(e) => setIsProspect(e.target.checked)}
      className="accent-blue-600 w-5 h-5"
    />
    <span>Is this a prospect?</span>
  </label>

  <button
    type="submit"
    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
  >
    ➕ Add Client
  </button>
</form>

      {/* Client List */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Your Clients</h2>
        {clients.length === 0 ? (
          <p className="text-gray-500">No clients yet.</p>
        ) : (
          <ul className="space-y-2">
            {clients.map((client) => (
              <li key={client.id} className="border-b pb-2">
                <div className="font-semibold">{client.name}</div>
                <div className="text-sm text-gray-600">{client.email || "No email"}</div>
                <div className="text-sm text-gray-600">{client.phone || "No phone"}</div>
                {client.is_prospect && (
  <div className="text-sm text-blue-600 font-medium">🔥 Prospect</div>
)}

              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  );
}
