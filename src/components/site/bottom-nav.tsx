"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Info, Map, Megaphone, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = { href: string; label: string; icon: LucideIcon };

const tabs: Tab[] = [
  { href: "/como-llegar", label: "Mapa", icon: Map },
  { href: "/atracciones", label: "Explorar", icon: Compass },
  { href: "/reportar", label: "Reportar", icon: Megaphone },
  { href: "/actividades", label: "Info", icon: Info },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Navegación móvil"
      className="fixed bottom-6 left-1/2 z-50 flex w-[92%] max-w-md -translate-x-1/2 items-center justify-around rounded-full border border-outline-variant/40 bg-surface/90 p-1.5 shadow-2xl backdrop-blur-xl md:hidden"
    >
      {tabs.map(({ href, label, icon: Icon }) => {
        const active =
          pathname === href || (href !== "/" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-col items-center justify-center rounded-full px-3 py-2 transition-all active:scale-95",
              active
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                : "text-on-surface-variant hover:text-primary",
            )}
          >
            <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.06em]">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
