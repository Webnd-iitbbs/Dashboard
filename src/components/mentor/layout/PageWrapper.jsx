import PageHeader from "@/components/ui/PageHeader";
import { cn } from "@/lib/utils";

const PageWrapper = ({ title, subtitle, actions, className, children }) => {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1200px] px-4 py-4 md:px-8 md:py-8",
        className
      )}
    >
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      {children}
    </div>
  );
};

export default PageWrapper;
