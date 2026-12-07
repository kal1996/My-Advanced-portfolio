
"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Award,
  FolderKanban,
  Home,
  Mail,
  Menu,
  UserRound,
  Wrench,
} from "lucide-react";

const NAV_ICONS = [Home, UserRound, Wrench, FolderKanban, Award, Mail];

export default function MobileNav({ activeSection }: { activeSection: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="inline-flex size-10 items-center justify-center rounded-full border border-border/70 bg-background/60 transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
        aria-label="Open navigation menu"
        aria-expanded={open}
      >
        <Menu className="h-6 w-6" />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[min(88vw,340px)] border-border bg-popover/95 px-5 py-6 backdrop-blur-xl"
      >
        <SheetHeader className="px-0 pr-10">
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
        </SheetHeader>

        <nav className="mt-4 flex flex-col gap-2" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, index) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            const Icon = NAV_ICONS[index];

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`group flex h-12 items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-all ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span
                  className={`flex size-8 items-center justify-center rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:text-primary"
                  }`}
                >
                  <Icon className="size-4" strokeWidth={2} />
                </span>
                <span>{link.name}</span>
                {isActive && (
                  <span className="ml-auto size-1.5 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-auto flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform active:scale-[0.98]"
        >
          <Mail className="size-4" />
          Hire Me
        </Link>
      </SheetContent>
    </Sheet>
  );
}
