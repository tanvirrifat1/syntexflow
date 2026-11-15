import Link from "next/link";
import type { ReactNode } from "react";
import { requireAdmin } from "../../lib/auth";
import { inquiriesStore, applicationsStore } from "../../lib/store";
import { logout } from "../actions";
import AdminNav from "../_components/AdminNav";
import { Logo } from "../../components/Navbar";
import ThemeToggle from "../../components/ThemeToggle";

// Everything here depends on the session cookie, so the whole dashboard is rendered per request.
export const instant = false;

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  const [inq, apps] = await Promise.all([inquiriesStore.list(), applicationsStore.list()]);
  const unread = { contacts: inq.filter((i) => !i.read).length, applications: apps.filter((i) => !i.read).length };

  return (
    <div className="min-h-screen bg-[#f8fafc] lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="theme-fixed flex flex-col gap-5 bg-[#050b18] p-4 lg:sticky lg:top-0 lg:h-screen lg:p-5">
        <div className="flex items-center justify-between">
          <Logo dark />
        </div>
        <AdminNav unread={unread} />
        <div className="mt-auto hidden flex-col gap-3 lg:flex">
          <Link href="/" target="_blank" className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#90a1b9] transition-colors hover:text-white">
            View website ↗
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="w-full rounded-lg border-[0.8px] border-[#314158] bg-[#1d293d] px-3.5 py-2.5 text-left text-sm font-semibold text-[#cad5e2] transition-colors hover:border-[#45556c]"
            >
              Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center justify-between gap-3 border-b-[0.8px] border-[#e2e8f0] bg-white px-5 py-3 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.6px] text-[#62748e]">Admin dashboard</span>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/" target="_blank" className="text-xs font-bold text-brand lg:hidden">
              View site ↗
            </Link>
            <form action={logout} className="lg:hidden">
              <button type="submit" className="text-xs font-bold text-[#62748e]">
                Log out
              </button>
            </form>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1100px] px-5 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
