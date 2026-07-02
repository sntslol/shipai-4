import { Suspense } from "react";
import { SectionCards } from "@/components/section-cards";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { Skeleton } from "@/components/ui/skeleton";

const sampleData = [
  {
    id: 1,
    header: "Revenue Growth",
    type: "Metric",
    status: "Active",
    target: "$12,000",
    limit: "$15,000",
    reviewer: "Team Lead",
  },
  {
    id: 2,
    header: "User Signups",
    type: "KPI",
    status: "Active",
    target: "500",
    limit: "1,000",
    reviewer: "Product",
  },
  {
    id: 3,
    header: "Churn Rate",
    type: "Metric",
    status: "Inactive",
    target: "2%",
    limit: "5%",
    reviewer: "Analytics",
  },
];

function CardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-[140px] rounded-xl" />
      ))}
    </div>
  );
}

function ChartSkeleton() {
  return <Skeleton className="h-[400px] rounded-xl" />;
}

function TableSkeleton() {
  return <Skeleton className="h-[300px] rounded-xl" />;
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <Suspense fallback={<CardsSkeleton />}>
        <SectionCards />
      </Suspense>
      <Suspense fallback={<ChartSkeleton />}>
        <ChartAreaInteractive />
      </Suspense>
      <Suspense fallback={<TableSkeleton />}>
        <DataTable data={sampleData} />
      </Suspense>
    </div>
  );
}
