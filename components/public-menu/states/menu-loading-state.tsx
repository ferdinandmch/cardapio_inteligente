import { Skeleton } from "@/components/ui/skeleton";

export function MenuLoadingState() {
  return (
    <div className="page-shell min-h-screen px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 pb-28">
        <div className="rounded-[2rem] border border-white/60 bg-card/80 p-6 shadow-[var(--shadow-soft)]">
          <div className="flex flex-col gap-4">
            <Skeleton className="h-7 w-32 rounded-full" />
            <Skeleton className="h-14 w-2/3 rounded-3xl" />
            <Skeleton className="h-5 w-full max-w-xl rounded-full" />
          </div>
        </div>
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-4">
            <Skeleton className="h-4 w-20 rounded-full" />
            <Skeleton className="h-10 w-52 rounded-3xl" />
            {Array.from({ length: 2 }).map((__, cardIndex) => (
              <div
                key={cardIndex}
                className="grid gap-4 rounded-[2rem] border border-white/60 bg-card/80 p-4 shadow-[var(--shadow-soft)] sm:grid-cols-[minmax(0,1fr)_9rem]"
              >
                <div className="flex flex-col gap-3">
                  <Skeleton className="h-6 w-2/3 rounded-full" />
                  <Skeleton className="h-4 w-24 rounded-full" />
                  <Skeleton className="h-4 w-full rounded-full" />
                  <Skeleton className="h-4 w-4/5 rounded-full" />
                </div>
                <Skeleton className="h-36 rounded-[1.4rem]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
