import { useState } from "react";
import { useComplaints } from "@/hooks";
import { getComplaintStats, exportToCsv } from "@/utils";
import { StatsCard } from "@/components/dashboard/stats-card";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import { ComplaintTable } from "@/components/complaints/complaint-table";
import { ComplaintForm } from "@/components/complaints/complaint-form";
import { Dialog, ConfirmDialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { Select } from "@/components/ui/select";
import type { Complaint, ComplaintStatus } from "@/types";
import {
  AlertTriangle,
  Download,
  FileWarning,
  MessageSquareWarning,
  Plus,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";

export function ComplaintsPage() {
  const {
    complaints,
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
    addComplaint,
    updateComplaint,
    resolveComplaint,
    deleteComplaint,
  } = useComplaints();

  const [formOpen, setFormOpen] = useState(false);
  const [editingComplaint, setEditingComplaint] = useState<Complaint | null>(
    null
  );
  const [deletingComplaint, setDeletingComplaint] = useState<Complaint | null>(
    null
  );

  const stats = getComplaintStats(complaints);

  const filterTabs = [
    { label: "All", value: "All", count: complaints.length },
    { label: "Open", value: "Open", count: stats.open },
    { label: "In Progress", value: "In Progress" },
    { label: "Resolved", value: "Resolved", count: stats.resolved },
  ];

  const handleEdit = (complaint: Complaint) => {
    setEditingComplaint(complaint);
    setFormOpen(true);
  };

  const handleFormSubmit = (data: Omit<Complaint, "id" | "createdAt">) => {
    if (editingComplaint) {
      updateComplaint(editingComplaint.id, data);
    } else {
      addComplaint(data);
    }
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingComplaint(null);
  };

  const handleResolve = (id: string) => {
    resolveComplaint(id);
    toast.success("Complaint resolved", {
      description: `Complaint ${id} has been marked as resolved.`,
    });
  };

  const handleConfirmDelete = () => {
    if (deletingComplaint) {
      deleteComplaint(deletingComplaint.id);
      toast.success("Complaint deleted", {
        description: `Complaint ${deletingComplaint.id} has been removed.`,
      });
      setDeletingComplaint(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Complaint Tracker
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Track, manage and resolve device complaints efficiently.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => exportToCsv(complaints)}
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button onClick={() => setFormOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Complaint
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Open Complaints"
          value={stats.open}
          icon={MessageSquareWarning}
          iconColor="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-50 dark:bg-amber-500/10"
        />
        <StatsCard
          title="Resolved"
          value={stats.resolved}
          icon={FileWarning}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-50 dark:bg-emerald-500/10"
        />
        <StatsCard
          title="High Priority"
          value={stats.highPriority}
          icon={AlertTriangle}
          iconColor="text-orange-600 dark:text-orange-400"
          iconBg="bg-orange-50 dark:bg-orange-500/10"
        />
        <StatsCard
          title="Critical"
          value={stats.critical}
          icon={ShieldAlert}
          iconColor="text-red-600 dark:text-red-400"
          iconBg="bg-red-50 dark:bg-red-500/10"
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs
          tabs={filterTabs}
          activeTab={statusFilter}
          onTabChange={(v) => {
            setStatusFilter(v as ComplaintStatus | "All");
            setPage(1);
          }}
        />
        <div className="flex items-center gap-2">
          <SearchInput
            placeholder="Search complaints..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            containerClassName="w-full sm:w-56"
          />
          <Select
            value={sortDir}
            onChange={(e) =>
              setSortDir(e.target.value as "asc" | "desc")
            }
            className="w-36"
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </Select>
        </div>
      </div>

      <ComplaintTable
        complaints={paginated}
        onResolve={handleResolve}
        onDelete={deleteComplaint}
        onEdit={handleEdit}
        onDeleteRequest={setDeletingComplaint}
      />

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      <Dialog
        open={formOpen}
        onClose={handleCloseForm}
        title={editingComplaint ? "Edit Complaint" : "Add Complaint"}
        description={
          editingComplaint
            ? "Update the complaint details below."
            : "Fill in the details to log a new complaint."
        }
      >
        <ComplaintForm
          onSubmit={handleFormSubmit}
          onClose={handleCloseForm}
          initialData={editingComplaint ?? undefined}
        />
      </Dialog>

      <ConfirmDialog
        open={!!deletingComplaint}
        onClose={() => setDeletingComplaint(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Complaint"
        description={`Are you sure you want to delete complaint ${deletingComplaint?.id}? This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  );
}
