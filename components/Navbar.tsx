"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Waves } from "lucide-react";
import { SITE_NAME } from "@/lib/seo";

const LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/mua", label: "Căn hộ bán" },
  { href: "/cho-thue", label: "Căn hộ cho thuê" },
  { href: "/lien-he", label: "Liên hệ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-brand-dark">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white">
            <Waves size={18} />
          </span>
          <span className="text-lg leading-tight">
            {SITE_NAME}
            <span className="block text-xs font-normal text-muted">Vinhomes Ocean Park</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Mở menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 pb-3 md:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-2 py-2 text-sm font-medium text-foreground/80 hover:bg-brand/10 hover:text-brand"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
