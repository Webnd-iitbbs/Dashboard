"use client";

import { useState } from "react";
import { BookOpen, Plus } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Tabs from "@/components/ui/Tabs";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ResSearch from "@/components/members/resources/ResSearch";
import ResourceCard from "@/components/members/resources/ResourceCard";
import { mockResources } from "@/views/member/mockresouce";

const RESOURCE_TABS = [
  { value: "provided", label: "Provided" },
  { value: "contributed", label: "Contributed" },
];

const SOURCES = ["All", "Mentor", "Community", "Friends"];

const MemberResourcesPage = () => {
  const [res, setRes] = useState("provided");
  const [src, setSrc] = useState("All");
  const [search, setSearch] = useState("");

  const filteredResources = mockResources.filter((resource) => {
    const matchesTab =
      res === "provided" ? resource.official : !resource.official;
    const matchesSource =
      src === "All" ||
      (src === "Mentor" && resource.author.toLowerCase().includes("mentor")) ||
      (src === "Community" && !resource.official) ||
      (src === "Friends" && !resource.official);
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      resource.title.toLowerCase().includes(query) ||
      resource.description.toLowerCase().includes(query) ||
      resource.author.toLowerCase().includes(query);

    return matchesTab && matchesSource && matchesSearch;
  });

  return (
    <PageWrapper
      title="Resources"
      subtitle="Study materials and community contributions"
      actions={
        <Button
          variant="primary"
          disabled
          title="Resource contributions API is not available yet"
        >
          <Plus size={16} aria-hidden="true" />
          Add a Contribution
        </Button>
      }
    >
      <Tabs
        tabs={RESOURCE_TABS}
        activeTab={res}
        onChange={setRes}
        className="mb-6"
      />

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="w-full md:max-w-sm">
          <ResSearch value={search} onChange={setSearch} />
        </div>

        {res === "provided" && (
          <div className="flex flex-wrap gap-2">
            {SOURCES.map((el) => {
              const active = src === el;
              return (
                <button
                  key={el}
                  type="button"
                  onClick={() => setSrc(el)}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 wd-type-label transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] ${
                    active
                      ? "border-[var(--wd-yellow)] bg-[var(--wd-yellow)] text-[var(--wd-black)]"
                      : "border-[var(--wd-gray)] bg-[var(--wd-surface)] text-[var(--wd-muted)] hover:bg-[var(--wd-hover)] hover:text-[var(--wd-white)]"
                  }`}
                >
                  {el}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filteredResources.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No resources found"
          description={
            search.trim()
              ? `No resources matched "${search.trim()}".`
              : "No resources are available in this category."
          }
          action={
            search.trim() || src !== "All"
              ? {
                  label: "Reset filters",
                  variant: "secondary",
                  onClick: () => {
                    setSearch("");
                    setSrc("All");
                  },
                }
              : undefined
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredResources.map((resource) => (
            <ResourceCard key={resource.id} {...resource} />
          ))}
        </div>
      )}
    </PageWrapper>
  );
};

export default MemberResourcesPage;
