import { redirect } from "next/navigation";
import { auth } from "../../auth";
import { supabase } from "../../lib/supabase";
import DashboardLive from "./dashboard-live";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const name = session.user.name || "Usuario NAZIS";
  const email = session.user.email || null;
  const image = session.user.image || null;

  const client = supabase;
  if (!client) {
    return (
      <DashboardLive
        user={{ name, email, image }}
        initialBalance={0}
        initialStatuses={[]}
        initialOrders={[]}
        initialLicenses={[]}
      />
    );
  }

  const [statusRes, ordersRes, licensesRes, profileRes] = await Promise.all([
    client.from("product_status").select("*").order("name"),
    email
      ? client
          .from("orders")
          .select("*")
          .eq("user_email", email)
          .order("created_at", { ascending: false })
          .limit(10)
      : Promise.resolve({ data: [] }),
    email
      ? client
          .from("licenses")
          .select("*")
          .eq("user_email", email)
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    email
      ? client.from("profiles").select("balance").eq("email", email).maybeSingle()
      : Promise.resolve({ data: null }),
  ]);

  return (
    <DashboardLive
      user={{ name, email, image }}
      initialBalance={Number(profileRes.data?.balance ?? 0)}
      initialStatuses={statusRes.data ?? []}
      initialOrders={ordersRes.data ?? []}
      initialLicenses={licensesRes.data ?? []}
    />
  );
}