import Link from "next/link";
import type { ReactNode } from "react";
import { serviceIcons } from "@/content/icons";
import { Arrow } from "../icons-ui";

export function ServiceIcon({ name }: { name: string }) {
  return (
    <div className="sp">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {serviceIcons[name]}
      </svg>
    </div>
  );
}

export function GoArrow() {
  return (
    <span className="go">
      <Arrow size={16} />
    </span>
  );
}

/** Card shell: a link when `href` is set, otherwise a plain div. Same markup as the original. */
export function CardShell({ href, children }: { href?: string; children: ReactNode }) {
  return href ? (
    <Link href={href} className="sc">
      {children}
    </Link>
  ) : (
    <div className="sc">{children}</div>
  );
}
