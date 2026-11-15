import type { Metadata } from "next";
import type { ReactNode } from "react";

// The dashboard is private: keep it out of search indexes.
export const metadata: Metadata = {
  title: "Dashboard — SyntexFlow",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
