"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type UserSummary = { id: string; email: string };
type RoleRow = { user_id: string; role: "customer" | "owner" | "driver" | "admin"; status: "pending" | "approved" | "rejected"; created_at?: string };
type VehicleRow = { id: string; owner_id: string; kind: "bike" | "car"; make_model: string; verification_status: "pending" | "approved" | "rejected"; is_available: boolean; created_at?: string };
type RideRow = { id: string; vehicle_kind: "bike" | "car"; pickup_text: string; destination_text: string; estimated_fare: number; status: string; created_at: string };

export default function DashboardClient({ user }: { user: UserSummary }) {
  const router = useRouter();
  const [supabase] = useState(() => createClient());
  const [roles, setRoles] = useState<RoleRow[]>([]);
  const [vehicles, setVehicles] = useState<VehicleRow[]>([]);
  const [adminVehicles, setAdminVehicles] = useState<VehicleRow[]>([]);
  const [marketplace, setMarketplace] = useState<VehicleRow[]>([]);
  const [rides, setRides] = useState<RideRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [kind, setKind] = useState<"bike" | "car">("bike");
  const [model, setModel] = useState("");
  const [registration, setRegistration] = useState("");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  const ownerRole = roles.find((item) => item.user_id === user.id && item.role === "owner");
  const isApprovedOwner = ownerRole?.status === "approved";
  const isAdmin = roles.some((item) => item.user_id === user.id && item.role === "admin" && item.status === "approved");
  const pendingRoles = isAdmin ? roles.filter((item) => item.role === "owner" && item.status === "pending") : [];

  const refresh = useCallback(async () => {
    const [roleResult, vehicleResult, adminVehicleResult, marketResult, rideResult] = await Promise.all([
      supabase.from("account_roles").select("user_id,role,status,created_at").order("created_at", { ascending: false }),
      supabase.from("vehicles").select("id,owner_id,kind,make_model,verification_status,is_available,created_at").eq("owner_id", user.id).order("created_at", { ascending: false }),
      supabase.from("vehicles").select("id,owner_id,kind,make_model,verification_status,is_available,created_at").order("created_at", { ascending: false }),
      supabase.from("vehicles").select("id,owner_id,kind,make_model,verification_status,is_available,created_at").eq("verification_status", "approved").eq("is_available", true).order("created_at", { ascending: false }),
      supabase.from("ride_requests").select("id,vehicle_kind,pickup_text,destination_text,estimated_fare,status,created_at").eq("customer_id", user.id).order("created_at", { ascending: false }),
    ]);
    if (roleResult.error) throw roleResult.error;
    if (vehicleResult.error) throw vehicleResult.error;
    if (adminVehicleResult.error) throw adminVehicleResult.error;
    if (marketResult.error) throw marketResult.error;
    if (rideResult.error) throw rideResult.error;
    setRoles((roleResult.data ?? []) as RoleRow[]);
    setVehicles((vehicleResult.data ?? []) as VehicleRow[]);
    setAdminVehicles((adminVehicleResult.data ?? []) as VehicleRow[]);
    setMarketplace((marketResult.data ?? []) as VehicleRow[]);
    setRides((rideResult.data ?? []) as RideRow[]);
  }, [supabase, user.id]);

  useEffect(() => {
    let alive = true;
    async function load() {
      const { data, error: authError } = await supabase.auth.getUser();
      if (!alive) return;
      if (authError || !data.user) { router.replace("/login"); return; }
      try { await refresh(); }
      catch (caught) { if (alive) setError(caught instanceof Error ? caught.message : "Could not load your dashboard."); }
    }
    load();
    return () => { alive = false; };
  }, [refresh, router, supabase]);

  async function runAction(action: () => Promise<void>, success: string) {
    setBusy(true); setError(""); setNotice("");
    try { await action(); setNotice(success); await refresh(); }
    catch (caught) { setError(caught instanceof Error ? caught.message : "The action could not be completed."); }
    finally { setBusy(false); }
  }

  async function requestOwnerAccess() {
    await runAction(async () => {
      const { error: requestError } = await supabase.from("account_roles").insert({ user_id: user.id, role: "owner", status: "pending" });
      if (requestError) throw requestError;
    }, "Owner access requested. Your account is pending review.");
  }

  async function addVehicle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await runAction(async () => {
      const { error: insertError } = await supabase.from("vehicles").insert({
        owner_id: user.id, kind, make_model: model.trim(), registration_number: registration.trim().toUpperCase(),
        verification_status: "pending", is_available: false, assigned_driver_id: null,
      });
      if (insertError) throw insertError;
      setModel(""); setRegistration("");
    }, "Vehicle submitted for review. It will not appear until approved.");
  }

  async function createDemoRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await runAction(async () => {
      const { error: insertError } = await supabase.from("ride_requests").insert({
        customer_id: user.id, vehicle_kind: kind, pickup_text: pickup.trim(), destination_text: destination.trim(),
        estimated_fare: 0, status: "requested", assigned_driver_id: null, vehicle_id: null,
      });
      if (insertError) throw insertError;
      setPickup(""); setDestination("");
    }, "Demo request saved. No driver was contacted and no ride was dispatched.");
  }

  async function approveOwner(item: RoleRow) {
    await runAction(async () => {
      const { error: updateError } = await supabase.from("account_roles").update({
        status: "approved", reviewed_at: new Date().toISOString(), reviewed_by: user.id,
      }).eq("user_id", item.user_id).eq("role", "owner");
      if (updateError) throw updateError;
    }, "Owner account approved.");
  }

  async function approveVehicle(item: VehicleRow) {
    await runAction(async () => {
      const { error: updateError } = await supabase.from("vehicles").update({
        verification_status: "approved", is_available: true,
      }).eq("id", item.id);
      if (updateError) throw updateError;
    }, "Vehicle listing approved.");
  }

  async function signOut() {
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  return <main className="dashboard-wrap">
    <header className="app-nav"><Link className="brand" href="/">book<span>now</span>.</Link><div className="nav-user"><span>{user.email}</span><button className="outline-button" onClick={signOut}>Sign out</button></div></header>
    <div className="dashboard-content">
      <div className="dashboard-heading"><div><div className="eyebrow">Your BookNow workspace</div><h1>Dashboard<span>.</span></h1><p className="muted">Manage your demo bookings and vehicle listings.</p></div><div className="status-pill">DEMO MODE · CHENNAI</div></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {notice && <p className="form-success" role="status">{notice}</p>}
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head"><div><div className="eyebrow">Customer</div><h2>Save a demo booking</h2></div><span className="panel-icon">↗</span></div>
          <p className="muted">This saves a test record only. It does not contact a driver, reserve a vehicle or process payment.</p>
          <form className="form-stack" onSubmit={createDemoRequest}>
            <label>Vehicle type<select value={kind} onChange={(e) => setKind(e.target.value as "bike" | "car")}><option value="bike">Bike</option><option value="car">Car</option></select></label>
            <label>Pickup area<input value={pickup} onChange={(e) => setPickup(e.target.value)} required minLength={2} maxLength={300} placeholder="e.g. Anna Nagar" /></label>
            <label>Destination<input value={destination} onChange={(e) => setDestination(e.target.value)} required minLength={2} maxLength={300} placeholder="e.g. Guindy" /></label>
            <button className="primary full" disabled={busy}>Save demo request</button>
          </form>
        </section>
        <section className="panel">
          <div className="panel-head"><div><div className="eyebrow">Vehicle owner</div><h2>Owner workspace</h2></div><span className="panel-icon">⌁</span></div>
          {!ownerRole && <><p className="muted">Request an owner account to submit vehicle listings for review.</p><button className="primary full" onClick={requestOwnerAccess} disabled={busy}>Request owner access</button></>}
          {ownerRole?.status === "pending" && <p className="approval-note">Your owner account is waiting for admin review.</p>}
          {ownerRole?.status === "rejected" && <p className="approval-note">Your owner request was not approved. Contact the project administrator.</p>}
          {isApprovedOwner && <form className="form-stack" onSubmit={addVehicle}>
            <p className="approval-note">Owner approved. New listings require review before appearing in the marketplace.</p>
            <label>Vehicle type<select value={kind} onChange={(e) => setKind(e.target.value as "bike" | "car")}><option value="bike">Bike</option><option value="car">Car</option></select></label>
            <label>Make and model<input value={model} onChange={(e) => setModel(e.target.value)} required minLength={2} maxLength={100} placeholder="e.g. Honda Activa" /></label>
            <label>Registration number<input value={registration} onChange={(e) => setRegistration(e.target.value)} required minLength={4} maxLength={20} placeholder="Vehicle registration" /></label>
            <button className="primary full" disabled={busy}>Submit vehicle for review</button>
          </form>}
          <div className="mini-list"><strong>Your listings</strong>
            {vehicles.length === 0 ? <p className="muted">No vehicle listings yet.</p> : vehicles.map((item) => <div className="list-row" key={item.id}><span>{item.kind === "bike" ? "🏍️" : "🚘"} {item.make_model}</span><span className={item.verification_status === "approved" ? "tag good" : "tag"}>{item.verification_status}</span></div>)}
          </div>
        </section>
      </div>
      <section className="panel section-panel"><div className="panel-head"><div><div className="eyebrow">Marketplace</div><h2>Approved listings</h2></div><span className="muted">{marketplace.length} available</span></div>
        {marketplace.length === 0 ? <p className="muted">No approved demo listings are available yet.</p> : <div className="listing-grid">{marketplace.map((item) => <article className="listing-card" key={item.id}><div className="listing-art">{item.kind === "bike" ? "🏍️" : "🚘"}</div><div><span className="tag good">Approved listing</span><h3>{item.make_model}</h3><p className="muted">{item.kind === "bike" ? "Bike" : "Car"} · Chennai demo marketplace</p></div></article>)}</div>}
      </section>
      <section className="panel section-panel"><div className="panel-head"><div><div className="eyebrow">Customer activity</div><h2>Your demo requests</h2></div><span className="muted">{rides.length} saved</span></div>
        {rides.length === 0 ? <p className="muted">Your saved demo requests will appear here.</p> : <div className="table-wrap"><table><thead><tr><th>Type</th><th>Pickup</th><th>Destination</th><th>Status</th><th>Created</th></tr></thead><tbody>{rides.map((ride) => <tr key={ride.id}><td>{ride.vehicle_kind}</td><td>{ride.pickup_text}</td><td>{ride.destination_text}</td><td><span className="tag">{ride.status}</span></td><td>{new Date(ride.created_at).toLocaleDateString("en-IN")}</td></tr>)}</tbody></table></div>}
      </section>
      {isAdmin && <section className="panel section-panel admin-panel"><div className="panel-head"><div><div className="eyebrow">Administration</div><h2>Review queue</h2></div><span className="tag good">Admin access</span></div>
        <h3>Pending owner requests</h3>
        {pendingRoles.length === 0 ? <p className="muted">No pending owner requests.</p> : pendingRoles.map((item) => <div className="list-row" key={item.user_id}><span>{item.user_id}</span><button className="small-action" disabled={busy} onClick={() => approveOwner(item)}>Approve owner</button></div>)}
        <h3>Pending vehicle listings</h3>
        {adminVehicles.filter((item) => item.verification_status === "pending").length === 0 ? <p className="muted">No pending vehicle listings visible in this queue.</p> : adminVehicles.filter((item) => item.verification_status === "pending").map((item) => <div className="list-row" key={item.id}><span>{item.make_model} · {item.kind}</span><button className="small-action" disabled={busy} onClick={() => approveVehicle(item)}>Approve listing</button></div>)}
        <p className="small-note">Admin access must be granted by the project owner through a trusted process. Users cannot grant themselves admin access.</p>
      </section>}
      <p className="safety-footer">BookNow is a software prototype. These records are for testing only. No transport is arranged, no driver is assigned, and no payments are collected.</p>
    </div>
  </main>;
}
