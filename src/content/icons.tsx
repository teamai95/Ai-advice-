import type { ReactNode } from "react";

/** Small line icons used on service cards (64x64 viewBox). */
export const serviceIcons: Record<string, ReactNode> = {
  t: (<><circle cx="32" cy="32" r="28"/><circle cx="32" cy="32" r="6"/><path d="M32 26V16M32 38v10M26 32H16M38 32h10M27.8 27.8 21 21M36.2 36.2 43 43M36.2 27.8 43 21M27.8 36.2 21 43"/><circle cx="32" cy="14" r="2.5"/><circle cx="32" cy="50" r="2.5"/><circle cx="14" cy="32" r="2.5"/><circle cx="50" cy="32" r="2.5"/></>),
  p: (<><path d="M16 6h22l10 10v18H16z"/><path d="M38 6v10h10M22 20h12M22 27h18M22 34v8h-6M32 34v14M42 34v8h6"/><circle cx="13" cy="42" r="3"/><circle cx="32" cy="51" r="3"/><circle cx="51" cy="42" r="3"/></>),
  a: (<><rect x="14" y="14" width="36" height="24" rx="8"/><circle cx="25" cy="26" r="3"/><circle cx="39" cy="26" r="3"/><path d="M32 14V7M30 7h4M32 38v10M32 48H18v3M32 48h14v3"/><circle cx="18" cy="54" r="3"/><circle cx="46" cy="54" r="3"/></>),
  w: (<><ellipse cx="32" cy="12" rx="14" ry="5"/><path d="M18 12v28c0 3 6 5 14 5s14-2 14-5V12M18 22c0 3 6 5 14 5s14-2 14-5M18 31c0 3 6 5 14 5s14-2 14-5M32 45v6M32 51H18M32 51h14"/><circle cx="15" cy="52" r="3"/><circle cx="49" cy="52" r="3"/></>),
  s: (<><circle cx="28" cy="28" r="16"/><path d="m40 40 14 14M20 32l6-6 5 5 8-9"/><circle cx="20" cy="32" r="2"/><circle cx="39" cy="22" r="2"/></>),
  d: (<><path d="M12 52V31M26 52V19M40 52V27M54 52V11M6 56h54"/><circle cx="12" cy="28" r="3"/><circle cx="26" cy="16" r="3"/><circle cx="40" cy="24" r="3"/><circle cx="54" cy="8" r="3"/></>),
};

/** Tool logo marks used in the "built on tools" row (36x36 viewBox). */
export const toolLogos: Record<string, ReactNode> = {
  "Make.com": (<><circle cx="9" cy="18" r="6"/><circle cx="27" cy="18" r="6"/><rect x="13" y="15" width="10" height="6"/></>),
  "n8n": (<><circle cx="7" cy="18" r="4.5"/><circle cx="18" cy="10" r="4.5"/><circle cx="18" cy="26" r="4.5"/><circle cx="30" cy="18" r="4.5"/></>),
  "OpenAI": (<><path fillRule="evenodd" d="M18 3l12 7v16l-12 7-12-7V10zm0 8-6 3.500v7L18 25l6-3.500v-7z"/></>),
  "Claude": (<><path d="M18 2l3 11 11-3-8 8 8 8-11-3-3 11-3-11-11 3 8-8-8-8 11 3z"/></>),
  "Clay": (<><path d="M4 30c0-14 8-26 28-26 0 14-8 26-28 26z"/></>),
  "Voiceflow": (<><rect x="4" y="14" width="4" height="8" rx="2"/><rect x="11" y="8" width="4" height="20" rx="2"/><rect x="18" y="4" width="4" height="28" rx="2"/><rect x="25" y="10" width="4" height="16" rx="2"/></>),
  "HubSpot": (<><circle cx="18" cy="20" r="8"/><rect x="16" y="3" width="4" height="9"/><circle cx="18" cy="4" r="3"/></>),
};

/** Compact 24px glyphs. */
export const glyphs: Record<string, ReactNode> = {
  t: (<><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></>),
  p: (<><path d="M12 20h9M16.5 3.5l4 4L8 20l-5 1 1-5z"/></>),
  a: (<><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></>),
  w: (<><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></>),
  s: (<><circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/></>),
  d: (<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>),
};
