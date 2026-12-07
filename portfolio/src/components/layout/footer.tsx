
import Link from "next/link";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { ArrowUpRight, ArrowUp } from "lucide-react";

export default function Footer() {
  const footerLinks = NAV_LINKS.filter((link) =>
    ["About", "Projects", "Certificates", "Contact"].includes(link.name)
  );

  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="container-custom mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <Link
              href="#home"
              className="text-2xl font-bold tracking-tight"
            >
              {SITE_CONFIG.name}
              <span className="text-primary">.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              {SITE_CONFIG.description}
            </p>

            <p className="mt-5 text-sm font-medium text-primary">
              Full Stack Developer
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Explore
            </h3>

            <nav className="mt-5 flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Let's Connect
            </h3>

            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Interested in my work or want to start a conversation?
              Find me on these platforms.
            </p>

            <div className="mt-5 flex flex-col gap-4">
              <Link
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
              >
                GitHub <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
              >
                LinkedIn <ArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex w-fit items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
              >
                {SITE_CONFIG.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">
            © 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>

          <Link
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
