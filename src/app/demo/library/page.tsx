import { Suspense } from "react";
import { LibraryView } from "@/components/dashboard/LibraryView";
import { Skeleton } from "@/components/ui/Skeleton";

export default function DemoLibraryPage() {
  return (
    <Suspense fallback={<Skeleton className="h-72 w-full" />}>
      <LibraryView basePath="/demo" />
    </Suspense>
  );
}
