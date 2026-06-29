import { machines } from "@/data";
import { useComplaints } from "@/hooks";
import { getComplaintStats, getMachineStats } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Monitor,
  ShieldAlert,
  TrendingUp,
  Wifi,
  WifiOff,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function ReportsPage() {
  const { complaints } = useComplaints();
  const machineStats = getMachineStats(machines);
  const complaintStats = getComplaintStats(complaints);

  const issueBreakdown = complaints.reduce(
    (acc, c) => {
      acc[c.issueType] = (acc[c.issueType] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const priorityBreakdown = complaints.reduce(
    (acc, c) => {
      acc[c.priority] = (acc[c.priority] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const uptimePercentage = Math.round(
    (machineStats.online / machineStats.total) * 100
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Reports & Analytics
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Insights and analytics across devices and complaints.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Fleet Uptime"
          value={`${uptimePercentage}%`}
          icon={TrendingUp}
          color="emerald"
        />
        <MetricCard
          label="Total Machines"
          value={machineStats.total.toString()}
          icon={Monitor}
          color="violet"
        />
        <MetricCard
          label="Open Complaints"
          value={complaintStats.open.toString()}
          icon={AlertTriangle}
          color="amber"
        />
        <MetricCard
          label="Resolution Rate"
          value={`${complaints.length > 0 ? Math.round((complaintStats.resolved / complaints.length) * 100) : 0}%`}
          icon={CheckCircle2}
          color="blue"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-violet-500" />
              Machine Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <BarRow
                label="Online"
                value={machineStats.online}
                total={machineStats.total}
                color="bg-emerald-500"
                icon={<Wifi className="h-3.5 w-3.5 text-emerald-500" />}
              />
              <BarRow
                label="Offline"
                value={machineStats.offline}
                total={machineStats.total}
                color="bg-red-500"
                icon={<WifiOff className="h-3.5 w-3.5 text-red-500" />}
              />
              <BarRow
                label="Needs Attention"
                value={machineStats.attention}
                total={machineStats.total}
                color="bg-amber-500"
                icon={
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldAlert className="h-4 w-4 text-red-500" />
              Complaints by Priority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(["Critical", "High", "Medium", "Low"] as const).map((p) => {
                const colors: Record<string, string> = {
                  Critical: "bg-red-500",
                  High: "bg-orange-500",
                  Medium: "bg-blue-500",
                  Low: "bg-zinc-400",
                };
                return (
                  <BarRow
                    key={p}
                    label={p}
                    value={priorityBreakdown[p] || 0}
                    total={complaints.length}
                    color={colors[p]}
                  />
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-indigo-500" />
              Issue Type Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(issueBreakdown)
                .sort(([, a], [, b]) => b - a)
                .map(([type, count]) => (
                  <div
                    key={type}
                    className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50/50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-800/30"
                  >
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {type}
                    </span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {count}
                    </span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  icon: typeof TrendingUp;
  color: string;
}) {
  const colorMap: Record<string, { bg: string; text: string }> = {
    emerald: {
      bg: "bg-emerald-50 dark:bg-emerald-500/10",
      text: "text-emerald-600 dark:text-emerald-400",
    },
    violet: {
      bg: "bg-violet-50 dark:bg-violet-500/10",
      text: "text-violet-600 dark:text-violet-400",
    },
    amber: {
      bg: "bg-amber-50 dark:bg-amber-500/10",
      text: "text-amber-600 dark:text-amber-400",
    },
    blue: {
      bg: "bg-blue-50 dark:bg-blue-500/10",
      text: "text-blue-600 dark:text-blue-400",
    },
  };

  const c = colorMap[color] || colorMap.violet;

  return (
    <Card className="group transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {label}
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              {value}
            </p>
          </div>
          <div
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-110",
              c.bg
            )}
          >
            <Icon className={cn("h-5 w-5", c.text)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BarRow({
  label,
  value,
  total,
  color,
  icon,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
  icon?: React.ReactNode;
}) {
  const percentage = total > 0 ? (value / total) * 100 : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {label}
          </span>
        </div>
        <span className="font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
          {value}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div
          className={cn("h-full rounded-full transition-all duration-700", color)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
