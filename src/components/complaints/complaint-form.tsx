import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { machines, issueTypes, priorities, complaintStatuses } from "@/data";
import type { Complaint } from "@/types";
import { Button } from "@/components/ui/button";

import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const complaintSchema = z.object({
  machineId: z.string().min(1, "Please select a machine"),
  issueType: z.string().min(1, "Please select an issue type"),
  priority: z.string().min(1, "Please select a priority"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must be at most 500 characters"),
  status: z.string().min(1, "Please select a status"),
});

type ComplaintFormData = z.infer<typeof complaintSchema>;

interface ComplaintFormProps {
  onSubmit: (data: Omit<Complaint, "id" | "createdAt">) => void;
  onClose: () => void;
  initialData?: Complaint;
}

export function ComplaintForm({
  onSubmit,
  onClose,
  initialData,
}: ComplaintFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ComplaintFormData>({
    resolver: zodResolver(complaintSchema),
    defaultValues: initialData
      ? {
          machineId: initialData.machineId,
          issueType: initialData.issueType,
          priority: initialData.priority,
          description: initialData.description,
          status: initialData.status,
        }
      : {
          machineId: "",
          issueType: "",
          priority: "",
          description: "",
          status: "Open",
        },
  });

  const handleFormSubmit = (data: ComplaintFormData) => {
    const machine = machines.find((m) => m.id === data.machineId);
    onSubmit({
      machineId: data.machineId,
      machineName: machine?.machineName ?? "Unknown",
      issueType: data.issueType as Complaint["issueType"],
      priority: data.priority as Complaint["priority"],
      description: data.description,
      status: data.status as Complaint["status"],
    });
    toast.success(
      initialData ? "Complaint updated successfully" : "Complaint added successfully",
      {
        description: `${machine?.machineName} — ${data.issueType}`,
      }
    );
    onClose();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <FormField label="Machine" error={errors.machineId?.message}>
        <Select {...register("machineId")}>
          <option value="">Select a machine</option>
          {machines.map((m) => (
            <option key={m.id} value={m.id}>
              {m.machineName} ({m.id})
            </option>
          ))}
        </Select>
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Issue Type" error={errors.issueType?.message}>
          <Select {...register("issueType")}>
            <option value="">Select type</option>
            {issueTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Priority" error={errors.priority?.message}>
          <Select {...register("priority")}>
            <option value="">Select priority</option>
            {priorities.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="Status" error={errors.status?.message}>
        <Select {...register("status")}>
          {complaintStatuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField label="Description" error={errors.description?.message}>
        <Textarea
          {...register("description")}
          placeholder="Describe the issue in detail..."
          rows={3}
        />
      </FormField>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {initialData ? "Update Complaint" : "Add Complaint"}
        </Button>
      </div>
    </form>
  );
}

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
      </label>
      {children}
      {error && (
        <p className={cn("text-xs font-medium text-red-500 animate-in slide-in-from-top-1 duration-200")}>
          {error}
        </p>
      )}
    </div>
  );
}
