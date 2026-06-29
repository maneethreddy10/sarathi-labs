import { formatDistanceToNow } from "date-fns";
import type {
  Complaint,
  ComplaintStats,
  DashboardStats,
  Machine,
} from "@/types";

export function getMachineStats(machines: Machine[]): DashboardStats {
  return {
    total: machines.length,
    online: machines.filter((m) => m.status === "online").length,
    offline: machines.filter((m) => m.status === "offline").length,
    attention: machines.filter((m) => m.attentionRequired).length,
  };
}

export function getComplaintStats(complaints: Complaint[]): ComplaintStats {
  return {
    open: complaints.filter((c) => c.status === "Open").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
    highPriority: complaints.filter((c) => c.priority === "High").length,
    critical: complaints.filter((c) => c.priority === "Critical").length,
  };
}

export function formatLastSync(isoString: string): string {
  return formatDistanceToNow(new Date(isoString), { addSuffix: true });
}

export function generateComplaintId(complaints: Complaint[]): string {
  const maxNum = complaints.reduce((max, c) => {
    const num = parseInt(c.id.replace("CMP-", ""), 10);
    return num > max ? num : max;
  }, 0);
  return `CMP-${String(maxNum + 1).padStart(3, "0")}`;
}

export function exportToCsv(complaints: Complaint[]): void {
  const headers = [
    "Complaint ID",
    "Machine",
    "Issue Type",
    "Priority",
    "Status",
    "Description",
    "Created Date",
  ];

  const rows = complaints.map((c) => [
    c.id,
    c.machineName,
    c.issueType,
    c.priority,
    c.status,
    `"${c.description.replace(/"/g, '""')}"`,
    new Date(c.createdAt).toLocaleDateString(),
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join(
    "\n"
  );

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `complaints-${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function isTemperatureHigh(temp: number): boolean {
  return temp > 8;
}
