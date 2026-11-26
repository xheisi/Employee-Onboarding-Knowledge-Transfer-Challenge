// Shared shell for ALL six dashboards: Sidebar + Topbar + content area.
// Edit here once, every dashboard changes. Do not build a separate sidebar per dashboard.
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

// Always fetch fresh data (otherwise Next.js freezes Supabase data at build time).
export const dynamic = "force-dynamic";

export default function DashboardsLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
