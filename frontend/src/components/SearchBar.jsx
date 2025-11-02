// src/components/SearchBar.jsx
import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    onSearch(q.trim());
    setQ("");
  };

  return (
    <form onSubmit={submit} className="flex gap-2 w-full max-w-md">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search city (e.g., Delhi)"
        className="flex-1 px-4 py-2 rounded-md border focus:outline-none focus:ring"
      />
      <button className="px-4 py-2 bg-sky-600 text-white rounded-md">Search</button>
    </form>
  );
}
