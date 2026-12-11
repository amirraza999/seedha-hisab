"use client";

import { useEffect } from "react";

/** Scrolls the `aria-current="page"` pill of a horizontal nav into view on load. */
export function ScrollCurrentIntoView({ navId }: { navId: string }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !current) return;
    nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }, [navId]);
  return null;
}
