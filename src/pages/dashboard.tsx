import { useMemo, useState } from "react";
import { machines } from "@/data";
import { getMachineStats } from "@/utils";
import { StatsCard } from "@/components/dashboard/stats-card";
import { MachineTable } from "@/components/dashboard/machine-table";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import { SearchInput } from "@/components/ui/input";
import type { MachineStatus } from "@/types";
import {
  AlertTriangle,
  Monitor,
  Wifi,
  WifiOff,
} from "lucide-react";

type StatusFilter = "all" | MachineStatus;

export function DashboardPage() {
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");
  const stats = getMachineStats(machines);

  const filteredMachines = useMemo(() => {
    let result = [...machines];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (m) =>
          m.id.toLowerCase().includes(q) ||
          m.machineName.toLowerCase().includes(q)
      );
    }

    if (filter === "attention") {
      result = result.filter((m) => m.attentionRequired);
    } else if (filter !== "all") {
      result = result.filter((m) => m.status === filter);
    }

    return result;
  }, [filter, search]);

  const filterTabs = [
    { label: "All", value: "all", count: stats.total },
    { label: "Online", value: "online", count: stats.online },
    { label: "Offline", value: "offline", count: stats.offline },
    { label: "Needs Attention", value: "attention", count: stats.attention },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Device Health Dashboard
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Monitor and manage all connected machines in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Machines"
          value={stats.total}
          icon={Monitor}
          trend="All registered devices"
          iconColor="text-violet-600 dark:text-violet-400"
          iconBg="bg-violet-50 dark:bg-violet-500/10"
        />
        <StatsCard
          title="Online"
          value={stats.online}
          icon={Wifi}
          trend={`${Math.round((stats.online / stats.total) * 100)}% uptime`}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-50 dark:bg-emerald-500/10"
        />
        <StatsCard
          title="Offline"
          value={stats.offline}
          icon={WifiOff}
          iconColor="text-red-600 dark:text-red-400"
          iconBg="bg-red-50 dark:bg-red-500/10"
        />
        <StatsCard
          title="Needs Attention"
          value={stats.attention}
          icon={AlertTriangle}
          iconColor="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-50 dark:bg-amber-500/10"
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs
          tabs={filterTabs}
          activeTab={filter}
          onTabChange={(v) => setFilter(v as StatusFilter)}
        />
        <SearchInput
          placeholder="Search by ID or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          containerClassName="w-full sm:w-64"
        />
      </div>

      <MachineTable machines={filteredMachines} />
    </div>
  );
}
