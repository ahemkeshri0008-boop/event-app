"use client";

import { useState } from "react";
import EventCard from "../components/EventCard";
import { events } from "../data";

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = events.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <div className="text-center mb-8">
  <h1 className="text-4xl font-bold mb-2">
    Chemical Engineering Events
  </h1>

  <p className="text-gray-600">
    Explore workshops, seminars, and industrial experiences designed for future chemical engineers.
  </p>
</div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Cards */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>

    </div>
  );
}