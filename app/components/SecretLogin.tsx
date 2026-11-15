"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Hidden entrance to the staff login: triple-click this text (the footer copyright line).
 * It looks like ordinary text to visitors; the login page itself is not linked anywhere on the site.
 */
export default function SecretLogin({ children }: { children: ReactNode }) {
  const router = useRouter();
  return (
    <span
      onClick={(e) => {
        if (e.detail >= 3) router.push("/admin/login");
      }}
      className="cursor-default select-none"
    >
      {children}
    </span>
  );
}
