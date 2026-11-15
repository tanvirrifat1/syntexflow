import { redirect } from "next/navigation";

export const instant = false;

// The old combined inbox was split into Contact messages, Applications and Subscribers.
export default function InboxRedirect() {
  redirect("/admin/contacts");
}
