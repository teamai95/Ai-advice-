"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./art";
import { Arrow } from "./icons-ui";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { cn } from "@/lib/utils";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const ref = useRef<HTMLElement>(null);
  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Shadow on scroll, hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const y = window.scrollY;
      el.classList.toggle("s", y > 10);
      if (!openRef.current) {
        if (y > 200 && y > last + 3) el.classList.add("hide");
        else if (y < last - 3 || y < 120) el.classList.remove("hide");
      }
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => {
    setOpen(false);
    setValue("");
  };
  const act = (href: string) => (pathname === href ? "act" : undefined);

  return (
    <header id="hd" ref={ref}>
      <div className="wrap nav">
        <Link href="/" className="logo" aria-label="Aii Advice home" onClick={close}>
          <LogoMark />
        </Link>
        <NavigationMenu value={value} onValueChange={setValue} delayDuration={80}>
          <NavigationMenuList id="menu" className={cn("menu", open && "show")}>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/" className={act("/")} onClick={close}>
                  Home
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem value="services">
              <NavigationMenuTrigger>Services</NavigationMenuTrigger>
              <NavigationMenuContent>
                {nav.services.map((s) => (
                  <NavigationMenuLink asChild key={s.href}>
                    <Link href={s.href} onClick={close}>
                      {s.title}
                      <small>{s.text}</small>
                    </Link>
                  </NavigationMenuLink>
                ))}
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/services/playbooks"
                  className={act("/services/playbooks")}
                  onClick={close}
                >
                  Playbooks
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/about" className={act("/about")} onClick={close}>
                  About
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/contact" className={act("/contact")} onClick={close}>
                  Contact
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <Link href="/contact" className="btn btn-p" onClick={close}>
          Book a Free Call <Arrow />
        </Link>
        <button
          className="burger"
          id="burger"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
