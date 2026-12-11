import { Suspense } from "react";
import { LibraryView } from "@/components/dashboard/LibraryView";
import { Skeleton } from "@/components/ui/Skeleton";

export default function AppLibraryPage() {
  return (
    <Suspense fallback={<Skeleton className="h-72 w-full" />}>
      <LibraryView basePath="/app" />
    </Suspense>
  );
}
