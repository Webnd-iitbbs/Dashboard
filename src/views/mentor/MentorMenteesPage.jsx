"use client";

import { useState } from "react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Input from "@/components/ui/Input";
import MenteeTable from "@/components/mentor/mentees/MenteeTable";

const mentees = [
  {
    id: 1,
    name: "Rick",
    domain: "Web Dev",
    github: "#",
    phone: "9875625651",
    xp: 5400,
    badges: 5,
    image: "#",
  },
  {
    id: 2,
    name: "Carrie",
    domain: "Design",
    github: "#",
    phone: "9879925651",
    xp: 400,
    badges: 0,
    image: "#",
  },
];

const MentorMenteesPage = () => {
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const filteredMentees = query
    ? mentees.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.domain.toLowerCase().includes(query)
      )
    : mentees;

  return (
    <PageWrapper title="Mentees" subtitle="Manage all assigned mentees">
      <div className="mb-6 max-w-md">
        <Input
          variant="search"
          placeholder="Search mentee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search mentees"
        />
      </div>

      <MenteeTable
        mentees={filteredMentees}
        hasSearch={Boolean(query)}
        onClearSearch={() => setSearch("")}
      />
    </PageWrapper>
  );
};

export default MentorMenteesPage;
