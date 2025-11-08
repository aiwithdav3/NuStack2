import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
export default async function DashboardPage() {
  const supabase = createClient();
  const { data, error } = await (await supabase).auth.getUser();
  if (error || !data?.user) redirect("/login");
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-neutral-300">Signed in as {data.user.email}</p>
      <div className="cyber-card p-4">
        <p>Notifications widget mounts here later.</p>
      </div>
    </section>
  );
}
