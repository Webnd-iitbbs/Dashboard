"use client";

import { BookOpen } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import EmptyState from "@/components/ui/EmptyState";

const MemberResourcesPage = () => {
  return (
    <PageWrapper
      title="Resources"
      subtitle="Study materials and community contributions"
    >
      <EmptyState
        icon={BookOpen}
        title="Coming soon"
        description="Curated study materials and member contributions will be available here soon."
      />
    </PageWrapper>
  );
};

export default MemberResourcesPage;
