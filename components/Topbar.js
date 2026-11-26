// Shared top bar (OWNER: Person 2). Shows the page title area and demo-mode notice.
// TODO: optional search box, current role label.
export default function Topbar() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-3">
      <span className="text-sm text-slate-500">Demo data only. Role switching is not real authorization.</span>
    </header>
  );
}
