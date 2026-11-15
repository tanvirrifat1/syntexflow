"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/posts", label: "Blog posts" },
  { href: "/admin/jobs", label: "Careers" },
  { href: "/admin/inbox", label: "Inbox" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminNav({ unread }: { unread: number }) {
  const path = usePathname();
  return (
    <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto lg:flex-col">
      {items.map((i) => {
        const on = i.exact ? path === i.href : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={on ? "page" : undefined}
            className={`flex items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
              on ? "bg-brand text-white" : "text-[#cad5e2] hover:bg-white/10 hover:text-white"
            }`}
          >
            {i.label}
            {i.href === "/admin/inbox" && unread > 0 && (
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold leading-4 text-brand">{unread}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
