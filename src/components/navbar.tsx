"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/problem", label: "Problem" },
  { href: "/solution", label: "Solution" },
  { href: "/benefits", label: "Benefits" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { setTheme, theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const activeTheme = theme === "system" ? systemTheme : theme;
  return (
    <header className="w-full top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/65 dark:supports-[backdrop-filter]:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 sticky">
      <div className="max-w-7xl mx-auto flex items-center h-16 px-4 gap-6">
        <Link href="/" className="font-semibold text-lg tracking-tight gradient-text">
          KMRL DocFlow
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {navItems.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md transition-colors hover:text-[var(--primary)] ${active ? "text-[var(--primary)] font-medium" : "text-slate-600 dark:text-slate-300"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {mounted && (
            <Button
              size="sm"
              variant="ghost"
              aria-label="Toggle theme"
              onClick={() => setTheme(activeTheme === "dark" ? "light" : "dark")}
            >
              {activeTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          )}
          <Button size="sm" className="hidden sm:inline-flex">Request Demo</Button>
        </div>
      </div>
    </header>
  );
}
