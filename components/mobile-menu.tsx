"use client";

import { assessmentLabel } from "@/lib/site-content";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";

export function MobileMenu({ links }: { links: readonly { href: string; label: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  function closeMenu(href: string) {
    if (menu.current) menu.current.open = false;
    if (href === "/#how-it-works" && window.location.pathname === "/") {
      document.getElementById("how-it-works")?.focus({ preventScroll: true });
    }
  }

  return (
    <details className="mobile-menu" ref={menu}>
      <summary>
        <Menu className="menu-open" size={23} aria-hidden />
        <X className="menu-close" size={23} aria-hidden />
        <span className="visually-hidden">Main menu</span>
      </summary>
      <nav aria-label="Mobile main navigation" className="mobile-menu-panel">
        <a href="/" onClick={() => closeMenu("/")}>Home</a>
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => closeMenu(href)}>{label}</a>
        ))}
        <a className="button button--dark" href="/contact" onClick={() => closeMenu("/contact")}>{assessmentLabel}</a>
      </nav>
    </details>
  );
}
