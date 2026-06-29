import type { Machine, Complaint } from "@/types";

export const machines: Machine[] = [
  {
    id: "MCH-001",
    machineName: "Vendo Pro X1",
    location: "Koramangala, Bengaluru",
    status: "online",
    lastSync: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    temperature: 4.2,
    battery: 92,
    attentionRequired: false,
  },
  {
    id: "MCH-002",
    machineName: "CoolServe 500",
    location: "Indiranagar, Bengaluru",
    status: "online",
    lastSync: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    temperature: 3.8,
    battery: 78,
    attentionRequired: false,
  },
  {
    id: "MCH-003",
    machineName: "SmartDispense M2",
    location: "HSR Layout, Bengaluru",
    status: "offline",
    lastSync: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    temperature: 22.1,
    battery: 15,
    attentionRequired: true,
  },
  {
    id: "MCH-004",
    machineName: "AquaFlow Z3",
    location: "Whitefield, Bengaluru",
    status: "online",
    lastSync: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
    temperature: 5.0,
    battery: 65,
    attentionRequired: false,
  },
  {
    id: "MCH-005",
    machineName: "NutriBot 700",
    location: "MG Road, Bengaluru",
    status: "attention",
    lastSync: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    temperature: 9.6,
    battery: 34,
    attentionRequired: true,
  },
  {
    id: "MCH-006",
    machineName: "Vendo Pro X2",
    location: "Jayanagar, Bengaluru",
    status: "online",
    lastSync: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    temperature: 4.5,
    battery: 88,
    attentionRequired: false,
  },
  {
    id: "MCH-007",
    machineName: "CoolServe 600",
    location: "Electronic City, Bengaluru",
    status: "offline",
    lastSync: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    temperature: 18.3,
    battery: 8,
    attentionRequired: true,
  },
  {
    id: "MCH-008",
    machineName: "SmartDispense M3",
    location: "Marathahalli, Bengaluru",
    status: "online",
    lastSync: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    temperature: 6.1,
    battery: 55,
    attentionRequired: false,
  },
];

export const initialComplaints: Complaint[] = [
  {
    id: "CMP-001",
    machineId: "MCH-003",
    machineName: "SmartDispense M2",
    issueType: "Machine Offline",
    priority: "High",
    description:
      "Machine has been offline for over 3 hours. Last sync shows elevated temperature. Customer complaints received about service unavailability.",
    status: "Open",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "CMP-002",
    machineId: "MCH-005",
    machineName: "NutriBot 700",
    issueType: "Cooling Issue",
    priority: "Medium",
    description:
      "Temperature readings consistently above optimal range. Compressor may need servicing. Currently at 9.6°C vs target of 5°C.",
    status: "In Progress",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "CMP-003",
    machineId: "MCH-007",
    machineName: "CoolServe 600",
    issueType: "Machine Offline",
    priority: "Critical",
    description:
      "Battery critically low at 8%. Machine offline in Electronic City. Requires immediate on-site attention for power module replacement.",
    status: "Open",
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "CMP-004",
    machineId: "MCH-001",
    machineName: "Vendo Pro X1",
    issueType: "Product Stuck",
    priority: "Low",
    description:
      "Customer reported product stuck in tray B3. Remote reset attempted but failed. Need field technician visit.",
    status: "Resolved",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "CMP-005",
    machineId: "MCH-002",
    machineName: "CoolServe 500",
    issueType: "Payment Issue",
    priority: "High",
    description:
      "UPI payments failing intermittently since morning. Card payments work fine. Payment gateway logs show timeout errors.",
    status: "In Progress",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
];

export const issueTypes = [
  "Machine Offline",
  "Payment Issue",
  "Product Stuck",
  "Cooling Issue",
  "Refill Required",
  "Other",
] as const;

export const priorities = ["Low", "Medium", "High", "Critical"] as const;

export const complaintStatuses = [
  "Open",
  "In Progress",
  "Resolved",
] as const;
