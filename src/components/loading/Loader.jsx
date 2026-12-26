import {
  Skeleton,
  SkeletonStatGrid,
  SkeletonTable,
} from "@/components/ui/Skeleton";

export default function Loader() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading content"
      className="mx-auto w-full max-w-[1200px] px-4 py-4 md:px-8 md:py-8 space-y-6"
    >
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>

      <SkeletonStatGrid count={4} />

      <SkeletonTable rows={5} columns={4} />
    </div>
  );
}
