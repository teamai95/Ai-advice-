"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const KEY = "aii-consent";
type Choice = "granted" | "denied" | "unset" | "ssr";
type Gtag = (...args: unknown[]) => void;

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
};
const read = (): Choice => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : "unset";
  } catch {
    return "unset";
  }
};

function choose(value: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* storage blocked: choice only lasts for this page view */
  }
  (window as unknown as { gtag?: Gtag }).gtag?.("consent", "update", {
    analytics_storage: value,
    ad_storage: "denied",
  });
  listeners.forEach((l) => l());
}

/** Lightweight consent banner. GTM/GA4 stays in "denied" consent mode until accepted. */
export function CookieBanner() {
  const choice = useSyncExternalStore(subscribe, read, () => "ssr" as Choice);
  if (choice !== "unset") return null;
  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="text-ink fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl bg-white p-4 text-sm shadow-[0_20px_50px_-20px_rgba(40,20,80,.5)] sm:flex-row sm:items-center sm:gap-5 sm:px-6"
    >
      <p className="m-0 flex-1 leading-snug">
        We use cookies to understand how the site is used. Analytics only runs if you accept. See
        our{" "}
        <Link href="/cookies" className="font-semibold underline">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="border-brand/20 text-brand cursor-pointer rounded-full border-2 bg-transparent px-5 py-2 font-bold"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="border-accent bg-accent text-brand cursor-pointer rounded-full border-2 px-5 py-2 font-bold"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
