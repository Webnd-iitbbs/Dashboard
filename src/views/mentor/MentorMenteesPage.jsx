"use client";

import { useState } from "react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Input from "@/components/ui/Input";
import MenteeTable from "@/components/mentor/mentees/MenteeTable";

const MentorMenteesPage = ({ mentees = [] }) => {
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const filteredMentees = query
    ? mentees.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.email.toLowerCase().includes(query)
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
