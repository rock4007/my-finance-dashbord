import { EditableDashboard } from "@/components/editable-dashboard";
import { getProviderStatuses } from "@/lib/provider-data";

export default function DashboardPage() {
  const providers = getProviderStatuses();
  return <EditableDashboard providers={providers} />;
}