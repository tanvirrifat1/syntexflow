import { requireAdmin } from "../../../lib/auth";
import { getSettings } from "../../../lib/store";
import { PageHeader } from "../../_components/ui";
import SettingsForm from "../../_components/SettingsForm";

export const instant = false;

export default async function SettingsPage(props: PageProps<"/admin/settings">) {
  await requireAdmin();
  const [settings, sp] = await Promise.all([getSettings(), props.searchParams]);
  return (
    <>
      <PageHeader title="Site settings" sub="Contact details and social links used across the website." />
      <SettingsForm settings={settings} saved={sp.saved === "1"} />
    </>
  );
}
