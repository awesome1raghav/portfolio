"use client";

import Link from "next/link";
import MagneticButton from "@/components/ui/MagneticButton";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = isHome
    ? [
        { label: "Work", href: "#work" },
        { label: "About", href: "#about" },
        { label: "Resume", href: "/resume" },
      ]
    : [
        { label: "Home", href: "/" },
        { label: "Work", href: "/#work" },
        { label: "About", href: "/#about" },
        { label: "Resume", href: "/resume" },
      ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-[1000] glass-navbar",
        scrolled ? "py-4 scrolled" : "py-10",
      )}
    >
      <div className="container mx-auto px-10 flex justify-between items-center">
        {isHome ? (
          <a
            href="/"
            className="text-xl font-headline font-bold tracking-tighter text-foreground"
          >
            RAGHAVENDRA<span className="text-primary">.</span>
          </a>
        ) : (
          <Link
            href="/"
            className="text-xl font-headline font-bold tracking-tighter text-foreground"
          >
            RAGHAVENDRA<span className="text-primary">.</span>
          </Link>
        )}
        <div className="hidden md:flex gap-14 items-center">
          {navItems.map((item) => (
            <MagneticButton key={item.label} strength={20}>
              {item.href.startsWith('#') ? (
                <a
                  href={item.href}
                  className="text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/40 hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/40 hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </MagneticButton>
          ))}
          <MagneticButton strength={30}>
            {isHome ? (
              <a
                href="#contact"
                className="px-10 py-3 bg-foreground text-background rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary transition-all duration-500"
              >
                Let's Talk
              </a>
            ) : (
              <Link
                href="/#contact"
                className="px-10 py-3 bg-foreground text-background rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary transition-all duration-500"
              >
                Let's Talk
              </Link>
            )}
          </MagneticButton>
        </div>
      </div>
    </nav>
  );
}
