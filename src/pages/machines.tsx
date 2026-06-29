import { machines } from "@/data";
import { MachineTable } from "@/components/dashboard/machine-table";
import { SearchInput } from "@/components/ui/input";
import { useMemo, useState } from "react";

export function MachinesPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search) return machines;
    const q = search.toLowerCase();
    return machines.filter(
      (m) =>
        m.id.toLowerCase().includes(q) ||
        m.machineName.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Machines
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Complete inventory of all registered machines and their status.
          </p>
        </div>
        <SearchInput
          placeholder="Search machines..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          containerClassName="w-64"
        />
      </div>

      <MachineTable machines={filtered} />
    </div>
  );
}
