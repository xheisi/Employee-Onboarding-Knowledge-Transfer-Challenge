import DemoLoginForm from "@/components/auth/DemoLoginForm";

export default function LoginPage() {
  const demoMode = process.env.DEMO_MODE === "true";
  const accounts = {
    employee: demoMode
      ? {
          username: process.env.DEMO_EMPLOYEE_USERNAME || "",
          password: process.env.DEMO_EMPLOYEE_PASSWORD || "",
        }
      : { username: "", password: "" },
    manager: demoMode
      ? {
          username: process.env.DEMO_MANAGER_USERNAME || "",
          password: process.env.DEMO_MANAGER_PASSWORD || "",
        }
      : { username: "", password: "" },
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <DemoLoginForm accounts={accounts} />
    </main>
  );
}
