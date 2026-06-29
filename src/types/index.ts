export type MachineStatus = "online" | "offline" | "attention";

export interface Machine {
  id: string;
  machineName: string;
  location: string;
  status: MachineStatus;
  lastSync: string;
  temperature: number;
  battery: number;
  attentionRequired: boolean;
}

export type IssueType =
  | "Machine Offline"
  | "Payment Issue"
  | "Product Stuck"
  | "Cooling Issue"
  | "Refill Required"
  | "Other";

export type Priority = "Low" | "Medium" | "High" | "Critical";

export type ComplaintStatus = "Open" | "In Progress" | "Resolved";

export interface Complaint {
  id: string;
  machineId: string;
  machineName: string;
  issueType: IssueType;
  priority: Priority;
  description: string;
  status: ComplaintStatus;
  createdAt: string;
}

export interface DashboardStats {
  total: number;
  online: number;
  offline: number;
  attention: number;
}

export interface ComplaintStats {
  open: number;
  resolved: number;
  highPriority: number;
  critical: number;
}

export type SortDirection = "asc" | "desc";

export interface PaginationState {
  page: number;
  pageSize: number;
}
