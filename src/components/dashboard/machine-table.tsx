import type { Machine, MachineStatus } from "@/types";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Tooltip } from "@/components/ui/tooltip";
import { EmptyState } from "@/components/ui/empty-state";
import { formatLastSync, isTemperatureHigh } from "@/utils";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Monitor,
  Thermometer,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface MachineTableProps {
  machines: Machine[];
}

const statusConfig: Record<
  MachineStatus,
  { label: string; variant: "success" | "destructive" | "warning"; icon: typeof CheckCircle2 }
> = {
  online: { label: "Online", variant: "success", icon: CheckCircle2 },
  offline: { label: "Offline", variant: "destructive", icon: XCircle },
  attention: { label: "Attention", variant: "warning", icon: AlertTriangle },
};

export function MachineTable({ machines }: MachineTableProps) {
  if (machines.length === 0) {
    return (
      <EmptyState
        icon={<Monitor className="h-7 w-7" />}
        title="No machines found"
        description="No machines match your current filters. Try adjusting your search criteria."
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/50">
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Machine
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Location
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Temperature
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Battery
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Status
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Last Sync
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Attention
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {machines.map((machine) => {
            const status = statusConfig[machine.status];
            const StatusIcon = status.icon;
            const tempHigh = isTemperatureHigh(machine.temperature);

            return (
              <tr
                key={machine.id}
                className="border-b border-zinc-100 transition-colors hover:bg-zinc-50/50 dark:border-zinc-800/50 dark:hover:bg-zinc-800/30 last:border-b-0"
              >
                <td className="px-4 py-3.5">
                  <div className="flex flex-col">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      {machine.machineName}
                    </span>
                    <span className="text-xs text-zinc-400">{machine.id}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-300">
                  {machine.location}
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <Thermometer
                      className={cn(
                        "h-3.5 w-3.5",
                        tempHigh
                          ? "text-red-500"
                          : "text-zinc-400 dark:text-zinc-500"
                      )}
                    />
                    <span
                      className={cn(
                        "font-medium tabular-nums",
                        tempHigh
                          ? "text-red-600 dark:text-red-400"
                          : "text-zinc-700 dark:text-zinc-300"
                      )}
                    >
                      {machine.temperature.toFixed(1)}°C
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2 min-w-[100px]">
                    <ProgressBar value={machine.battery} className="w-16" />
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {machine.battery}%
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={status.variant}>
                    <StatusIcon className="h-3 w-3" />
                    {status.label}
                  </Badge>
                </td>
                <td className="px-4 py-3.5 text-zinc-500 dark:text-zinc-400">
                  <Tooltip content={new Date(machine.lastSync).toLocaleString()}>
                    <span className="cursor-default">
                      {formatLastSync(machine.lastSync)}
                    </span>
                  </Tooltip>
                </td>
                <td className="px-4 py-3.5">
                  {machine.attentionRequired ? (
                    <Badge variant="warning">
                      <AlertTriangle className="h-3 w-3" />
                      Required
                    </Badge>
                  ) : (
                    <span className="text-zinc-400 dark:text-zinc-500">—</span>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <Tooltip content="View details">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Tooltip>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
