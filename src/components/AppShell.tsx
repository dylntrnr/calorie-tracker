"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/scanner", label: "Scanner" },
  { href: "/recipes", label: "Recipes" },
  { href: "/weight", label: "Weight" },
  { href: "/settings", label: "Settings" },
];

export default function AppShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-app text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-5 pb-24 pt-6">
        {(title || subtitle) && (
          <header className="mb-6">
            {title && <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>}
            {subtitle && <p className="text-sm text-white/70">{subtitle}</p>}
          </header>
        )}
        <main className="flex-1 space-y-6">{children}</main>
      </div>
      <nav className="fixed bottom-0 left-0 right-0 border-t border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between px-6 py-3 text-xs">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 text-[11px] font-medium uppercase tracking-[0.2em] transition ${
                  active ? "text-white" : "text-white/50"
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: active ? "#6ee7b7" : "#2f2f2f" }} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
