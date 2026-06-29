import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { AppLayout } from "@/components/layout/app-layout";
import { DashboardPage } from "@/pages/dashboard";
import { MachinesPage } from "@/pages/machines";
import { ComplaintsPage } from "@/pages/complaints";
import { ReportsPage } from "@/pages/reports";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/machines" element={<MachinesPage />} />
          <Route path="/complaints" element={<ComplaintsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Route>
      </Routes>
      <Toaster
        position="bottom-right"
        toastOptions={{
          className:
            "!bg-white !border-zinc-200 !text-zinc-900 dark:!bg-zinc-900 dark:!border-zinc-700 dark:!text-zinc-100 !shadow-lg",
        }}
        richColors
      />
    </BrowserRouter>
  );
}
