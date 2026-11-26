"use client";

import { useState } from "react";

export default function DemoLoginForm({ accounts }) {
  const [role, setRole] = useState("employee");
  const [username, setUsername] = useState(accounts.employee.username);
  const [password, setPassword] = useState(accounts.employee.password);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function changeRole(nextRole) {
    setRole(nextRole);
    setError("");
    setUsername(accounts[nextRole].username);
    setPassword(accounts[nextRole].password);
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, username, password }),
      });
      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(body.error || "Invalid username or password");
        return;
      }

      window.location.assign(body.redirectTo);
    } catch {
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border-[1.5px] border-[#C9A227] bg-white p-6 shadow-[0_8px_28px_rgba(201,162,39,0.22)]">
      <p className="text-xs font-medium uppercase tracking-wider text-[#8A6A0A]">Demo mode - fictional accounts</p>
      <h1 className="mt-2 text-2xl font-bold text-[#14532D]">Log in</h1>

      <form className="mt-6 space-y-4" onSubmit={submit}>
        <fieldset>
          <legend className="text-sm font-medium text-[#1B2A41]">Role</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {["employee", "manager"].map((item) => (
              <button key={item} type="button" onClick={() => changeRole(item)} className={`rounded-xl border px-3 py-3 text-sm font-medium capitalize ${role === item ? "border-[#C9A227] bg-[#EEF6F0] text-[#14532D]" : "border-slate-200 text-slate-600"}`}>
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block text-sm font-medium text-[#1B2A41]">
          Username
          <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required className="mt-1.5 w-full rounded-xl border border-[#E3C25B] px-3 py-3 text-[#1B2A41]" />
        </label>

        <label className="block text-sm font-medium text-[#1B2A41]">
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required className="mt-1.5 w-full rounded-xl border border-[#E3C25B] px-3 py-3 text-[#1B2A41]" />
        </label>

        {error && <p className="rounded-xl bg-[#FCEBEB] px-3 py-2 text-sm text-[#A32D2D]" role="alert">{error}</p>}

        <button type="submit" disabled={loading} className="w-full rounded-xl border border-[#C9A227] bg-[#14532D] px-4 py-3 text-sm font-medium text-[#F6E7B0] hover:bg-[#166534] disabled:opacity-60">
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </div>
  );
}
