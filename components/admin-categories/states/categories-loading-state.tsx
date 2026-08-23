import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function CategoriesLoadingState() {
  return (
    <div className="flex flex-col gap-6">
      <Card className="border-white/60 bg-card/90">
        <CardHeader className="gap-3">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-10 w-full max-w-2xl" />
        </CardHeader>
      </Card>

      <Card className="border-white/60 bg-card/90">
        <CardHeader className="gap-3">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-12 w-full" />
        </CardHeader>
        <CardContent className="flex flex-col gap-3 pt-0">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </CardContent>
      </Card>
    </div>
  );
}
