
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Code2,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="container-custom relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          {/* Welcome Label */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Welcome to my portfolio
          </div>

          <p className="mb-3 text-lg font-medium text-muted-foreground">
            Hello, I'm
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            {SITE_CONFIG.name}
            <span className="text-primary">.</span>
          </h1>

          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
            <span className="gradient-text">
              Full Stack Developer
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
            I build modern, responsive, and scalable web applications
            with a passion for clean code, creative design, and
            meaningful digital experiences.
          </p>

          {/* Technology Highlights */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {[
              "React",
              "Next.js",
              "Node.js",
              "Python",
              "Django",
              "Spring Boot",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary sm:text-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
            <Link
              href="#projects"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="/resume/resume.pdf"
              download
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-6 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-muted"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center justify-center gap-6 lg:justify-start">
            <Link
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              GitHub
              <ExternalLink className="h-4 w-4" />
            </Link>

            <Link
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              LinkedIn
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative">

            {/* Decorative Rings */}
            <div className="absolute -inset-5 rounded-full border border-primary/20" />

            <div className="absolute -inset-10 rounded-full border border-primary/10" />

            {/* Profile Picture */}
            <div className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-primary/30 bg-muted shadow-2xl shadow-primary/10 sm:h-72 sm:w-72 lg:h-96 lg:w-96">
              <Image
                src="/images/profile/profile.jpg"
                alt="My profile picture"
                fill
                priority
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 384px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Developer Badge */}
            <div className="absolute -bottom-4 -left-4 flex items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-xl sm:-left-8 sm:p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Code2 className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm font-bold">
                  Developer
                </p>
                <p className="text-xs text-muted-foreground">
                  Building the web
                </p>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
