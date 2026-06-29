import type { Complaint, ComplaintStatus, Priority } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Tooltip } from "@/components/ui/tooltip";
import {
  CheckCircle2,
  Edit3,
  MessageSquareWarning,
  Trash2,
} from "lucide-react";

interface ComplaintTableProps {
  complaints: Complaint[];
  onResolve: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (complaint: Complaint) => void;
  onDeleteRequest: (complaint: Complaint) => void;
}

const priorityVariant: Record<
  Priority,
  "secondary" | "info" | "warning" | "destructive"
> = {
  Low: "secondary",
  Medium: "info",
  High: "warning",
  Critical: "destructive",
};

const statusVariant: Record<ComplaintStatus, "warning" | "info" | "success"> = {
  Open: "warning",
  "In Progress": "info",
  Resolved: "success",
};

export function ComplaintTable({
  complaints,
  onEdit,
  onResolve,
  onDeleteRequest,
}: ComplaintTableProps) {
  if (complaints.length === 0) {
    return (
      <EmptyState
        icon={<MessageSquareWarning className="h-7 w-7" />}
        title="No complaints found"
        description="No complaints match your current filters. Try adjusting your search or filter criteria."
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/50">
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Complaint ID
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Machine
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Issue
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Priority
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Status
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Created Date
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr
              key={complaint.id}
              className="border-b border-zinc-100 transition-colors hover:bg-zinc-50/50 dark:border-zinc-800/50 dark:hover:bg-zinc-800/30 last:border-b-0"
            >
              <td className="px-4 py-3.5">
                <span className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  {complaint.id}
                </span>
              </td>
              <td className="px-4 py-3.5">
                <div className="flex flex-col">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {complaint.machineName}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {complaint.machineId}
                  </span>
                </div>
              </td>
              <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-300">
                {complaint.issueType}
              </td>
              <td className="px-4 py-3.5">
                <Badge variant={priorityVariant[complaint.priority]}>
                  {complaint.priority}
                </Badge>
              </td>
              <td className="px-4 py-3.5">
                <Badge variant={statusVariant[complaint.status]}>
                  {complaint.status}
                </Badge>
              </td>
              <td className="px-4 py-3.5 text-zinc-500 dark:text-zinc-400">
                {new Date(complaint.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </td>
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-1">
                  {complaint.status !== "Resolved" && (
                    <Tooltip content="Resolve">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/10"
                        onClick={() => onResolve(complaint.id)}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                  )}
                  <Tooltip content="Edit">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(complaint)}
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                  </Tooltip>
                  <Tooltip content="Delete">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                      onClick={() => onDeleteRequest(complaint)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </Tooltip>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
