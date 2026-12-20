import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { VisitorsDashboard } from "@/components/admin/visitors-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminVisitorsPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  return <VisitorsDashboard />;
}
