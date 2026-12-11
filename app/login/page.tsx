"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [role, setRole] = useState<"customer" | "owner">("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage(""); setError("");
    try {
      const supabase = createClient();
      if (mode === "signup") {
        if (name.trim().length < 2) throw new Error("Enter your full name.");
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { data: { full_name: name.trim(), requested_role: role }, emailRedirectTo: window.location.origin + "/auth/callback" },
        });
        if (authError) throw authError;
        if (data.session && data.user && role === "owner") {
          const { error: roleError } = await supabase.from("account_roles").insert({ user_id: data.user.id, role: "owner", status: "pending" });
          if (roleError) throw roleError;
        }
        if (data.session) router.replace("/dashboard");
        else setMessage("Account created. Check your email to confirm your address, then sign in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        router.replace("/dashboard");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return <main className="auth-wrap">
    <div className="auth-top"><Link className="brand" href="/">book<span>now</span>.</Link><Link className="text-link" href="/">Back to home</Link></div>
    <section className="auth-card">
      <div className="eyebrow">Chennai-first mobility marketplace</div>
      <h1>{mode === "signin" ? "Welcome back." : "Create your account."}</h1>
      <p className="muted">{mode === "signin" ? "Sign in to manage demo bookings and listings." : "Join as a customer or request an owner account."}</p>
      <div className="switcher">
        <button type="button" className={mode === "signin" ? "selected" : ""} onClick={() => { setMode("signin"); setError(""); setMessage(""); }}>Sign in</button>
        <button type="button" className={mode === "signup" ? "selected" : ""} onClick={() => { setMode("signup"); setError(""); setMessage(""); }}>Create account</button>
      </div>
      <form onSubmit={submit} className="form-stack">
        {mode === "signup" && <>
          <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required minLength={2} placeholder="Your name" /></label>
          <label>Account type<select value={role} onChange={(e) => setRole(e.target.value as "customer" | "owner")}><option value="customer">Customer</option><option value="owner">Vehicle owner (approval required)</option></select></label>
        </>}
        <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required placeholder="you@example.com" /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signin" ? "current-password" : "new-password"} required minLength={8} placeholder="At least 8 characters" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-success" role="status">{message}</p>}
        <button className="primary full" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</button>
      </form>
      <p className="small-note">Owner accounts and vehicle listings require review. BookNow records demo requests only; it does not dispatch rides or process payments.</p>
    </section>
  </main>;
}
