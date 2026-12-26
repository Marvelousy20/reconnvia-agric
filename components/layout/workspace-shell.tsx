"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "@/lib/storage/workspace";

export function WorkspaceShell({
  role,
  items,
  children,
}: {
  role: "buyer" | "supplier" | "admin";
  items: { href: string; label: string }[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { resetWorkspace } = useWorkspace();
  const title =
    role === "buyer" ? "Buyer workspace" : role === "supplier" ? "Supplier workspace" : "Admin workspace";

  return (
    <div className="min-h-full bg-canvas">
      <div className="border-b border-line bg-surface">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden text-sm text-muted md:inline">{title}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="hidden text-sm font-medium text-muted hover:text-ink sm:inline">
              Public site
            </Link>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                if (window.confirm("Reset all local Reconnvia records in this browser session?")) {
                  resetWorkspace();
                }
              }}
            >
              Reset
            </Button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line lg:hidden"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">{open ? "Close workspace menu" : "Open workspace menu"}</span>
            </button>
          </div>
        </div>
      </div>
      <div className="container-page grid gap-6 py-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className={`${open ? "block" : "hidden"} lg:block`}>
          <nav className="rounded-2xl border border-line bg-surface p-3" aria-label={title}>
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-xl px-3 py-2.5 text-sm font-medium ${
                    active ? "bg-forest text-white" : "text-muted hover:bg-canvas hover:text-ink"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main id="content" className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
