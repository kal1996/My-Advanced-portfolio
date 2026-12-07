
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Code2,
  Palette,
  Video,
  BookOpen,
  GraduationCap,
  Monitor,
  ArrowUpRight,
} from "lucide-react";

const tabs = [
  { id: "journey", label: "My Journey", icon: UserRound },
  { id: "interests", label: "My Interests", icon: Palette },
  { id: "work", label: "What I Do", icon: Code2 },
];

const content = {
  journey: {
    title: "My Journey in Technology",
    paragraphs: [
      "I'm a passionate developer who enjoys turning ideas into useful and engaging digital experiences.",
      "My learning journey has introduced me to frontend and backend development, modern UI technologies, and creative digital tools. I continuously explore new technologies and improve my skills through practical projects and online courses.",
    ],
    highlights: [
      "Continuous learning and improvement",
      "Hands-on project development",
      "Exploring modern web technologies",
    ],
  },
  interests: {
    title: "Beyond Writing Code",
    paragraphs: [
      "Technology is not my only interest. I also enjoy creative activities that help me think differently and approach problems from new perspectives.",
      "Video editing, graphic design, and online learning are some of the activities I enjoy. They help me combine creativity with technical thinking.",
    ],
    highlights: [
      "Video editing and storytelling",
      "Graphic design and visual creativity",
      "Learning new tools and technologies",
    ],
  },
  work: {
    title: "What I Enjoy Building",
    paragraphs: [
      "I enjoy building modern web applications with responsive interfaces and useful features.",
      "My experience includes working with React, Next.js, Tailwind CSS, Node.js, Python, Django, and Spring Boot. I also use shadcn/ui to create consistent and accessible user interfaces.",
    ],
    highlights: [
      "Responsive frontend development",
      "Backend and API development",
      "Modern UI design and implementation",
    ],
  },
};

type TabId = keyof typeof content;

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<TabId>("journey");

  const activeContent = content[activeTab];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-muted/30 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="container-custom mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Get to know me
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            About <span className="gradient-text">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">
            A little about my background, technical interests, and
            passion for creating digital experiences.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="/images/profile/Screenshot 2026-04-23 192748.png"
                  alt="Profile portrait"
                  fill
                  sizes="(max-width: 768px) 90vw, 450px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="flex items-center gap-3 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Code2 className="h-6 w-6" />
                </div>

                <div>
                  <p className="font-semibold">Full Stack Developer</p>
                  <p className="text-sm text-muted-foreground">
                    Technology & Creativity
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive About Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >

            {/* Tab Navigation */}
            <div
              role="tablist"
              aria-label="About information"
              className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-border bg-background p-2"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id as TabId)}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Animated Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-2xl font-bold sm:text-3xl">
                  {activeContent.title}
                </h3>

                {activeContent.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mt-5 leading-8 text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="mt-8 space-y-4">
                  {activeContent.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <ArrowUpRight className="h-3 w-3" />
                      </div>

                      <p className="text-sm font-medium sm:text-base">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interests */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { icon: Code2, label: "Development" },
                { icon: Palette, label: "Graphic Design" },
                { icon: Video, label: "Video Editing" },
                { icon: BookOpen, label: "Online Courses" },
                { icon: GraduationCap, label: "Learning" },
                { icon: Monitor, label: "UI Development" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-2 rounded-xl border border-border bg-background p-4 text-center transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="text-xs font-medium sm:text-sm">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
