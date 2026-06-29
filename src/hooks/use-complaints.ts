import { useCallback, useMemo, useState } from "react";
import type { Complaint, ComplaintStatus, SortDirection } from "@/types";
import { initialComplaints } from "@/data";
import { useLocalStorage } from "./use-local-storage";
import { generateComplaintId } from "@/utils";

export function useComplaints() {
  const [complaints, setComplaints] = useLocalStorage<Complaint[]>(
    "sarathi-complaints",
    initialComplaints
  );
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ComplaintStatus | "All">(
    "All"
  );
  const [sortDir, setSortDir] = useState<SortDirection>("desc");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const addComplaint = useCallback(
    (data: Omit<Complaint, "id" | "createdAt">) => {
      setComplaints((prev) => [
        {
          ...data,
          id: generateComplaintId(prev),
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    },
    [setComplaints]
  );

  const updateComplaint = useCallback(
    (id: string, data: Partial<Complaint>) => {
      setComplaints((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...data } : c))
      );
    },
    [setComplaints]
  );

  const resolveComplaint = useCallback(
    (id: string) => {
      updateComplaint(id, { status: "Resolved" });
    },
    [updateComplaint]
  );

  const deleteComplaint = useCallback(
    (id: string) => {
      setComplaints((prev) => prev.filter((c) => c.id !== id));
    },
    [setComplaints]
  );

  const filtered = useMemo(() => {
    let result = [...complaints];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.id.toLowerCase().includes(q) ||
          c.machineName.toLowerCase().includes(q) ||
          c.issueType.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((c) => c.status === statusFilter);
    }

    result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortDir === "desc" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [complaints, search, statusFilter, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return {
    complaints,
    filtered,
    paginated,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    sortDir,
    setSortDir,
    page,
    setPage,
    totalPages,
    pageSize,
    addComplaint,
    updateComplaint,
    resolveComplaint,
    deleteComplaint,
  };
}
