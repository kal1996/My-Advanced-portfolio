
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import ThemeToggle from "@/components/layout/theme-toggle";
import MobileNav from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map((link) =>
        document.querySelector(link.href)
      );

      const current = sections
        .filter((section): section is Element => section !== null)
        .filter((section) => {
          return section.getBoundingClientRect().top <= 150;
        })
        .at(-1);

      if (current?.id) {
        setActiveSection(current.id);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/90 shadow-sm backdrop-blur-xl"
          : "bg-background/70 backdrop-blur-md"
      }`}
    >
      <div className="container-custom flex h-20 items-center justify-between gap-4">

        {/* Logo - Left */}
        <Link
          href="#home"
          className="shrink-0 text-xl font-bold tracking-tight sm:text-2xl"
        >
          {SITE_CONFIG.name}
          <span className="text-primary">.</span>
        </Link>

        {/* Desktop Navigation - Center */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Actions - Right */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <Link href="#contact" className="hidden sm:block">
            <Button className="rounded-full px-5">
              Hire Me
            </Button>
          </Link>

          {/* Mobile menu only */}
          <div className="lg:hidden">
            <MobileNav activeSection={activeSection} />
          </div>
        </div>

      </div>
    </header>
  );
}
