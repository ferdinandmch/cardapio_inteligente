import { Skeleton } from "@/components/ui/skeleton";

export function LoginLoadingState() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
      <div className="w-full max-w-md">
        <div className="rounded-[2rem] border border-white/60 bg-card/90 p-6 shadow-[var(--shadow-soft)]">
          <div className="flex flex-col gap-5">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-12 w-2/3 rounded-3xl" />
            <Skeleton className="h-4 w-full rounded-full" />
            <Skeleton className="h-24 w-full rounded-[1.4rem]" />
            <Skeleton className="h-24 w-full rounded-[1.4rem]" />
            <Skeleton className="h-12 w-full rounded-full" />
          </div>
        </div>
      </div>
    </main>
  );
}

