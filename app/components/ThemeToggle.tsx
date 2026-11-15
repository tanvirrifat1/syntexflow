"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./ui";

// The <html class="dark"> flag is the single source of truth. A tiny inline script in the root layout sets it
// before first paint, so we only need to observe it here.
function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage can be blocked; the toggle still works for this visit */
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={toggle}
      className="relative hidden h-[30px] w-[70px] items-center rounded-full border-[0.8px] border-[#e2e8f0] bg-[rgba(241,245,249,0.9)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] sm:flex"
    >
      <span
        aria-hidden
        className={`absolute left-1 top-1 h-[22px] w-[30px] rounded-full bg-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-transform duration-200 ${
          dark ? "translate-x-[30px]" : "translate-x-0"
        }`}
      />
      <span className="relative flex w-[35px] justify-center">
        <Icon src="header/sun.svg" size={14} />
      </span>
      <span className="relative flex w-[35px] justify-center">
        <Icon src="header/moon.svg" size={13.3} />
      </span>
    </button>
  );
}
