
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Server,
  Palette,
  ArrowUpRight,
  Sparkles,
  Layers,
} from "lucide-react";
import { skills } from "@/data/skills";

const categories = [
  { name: "All Skills", icon: Layers },
  { name: "Frontend", icon: Code2 },
  { name: "Backend", icon: Server },
  { name: "UI Development", icon: Palette },
];

type Skill = (typeof skills)[number];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("All Skills");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const filteredSkills =
    activeCategory === "All Skills"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-primary/5 blur-[100px]" />

      <div className="container-custom relative mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="h-4 w-4" />
            My Expertise
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Technical <span className="gradient-text">Skills</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">
            Technologies and tools I use to build modern web applications,
            develop backend systems, and create engaging user interfaces.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.name;

            return (
              <button
                key={category.name}
                type="button"
                onClick={() => {
                  setActiveCategory(category.name);
                  setSelectedSkill(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary"
                }`}
              >
                <Icon className="h-4 w-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkill === skill.name;

              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-2xl border p-5 transition-all duration-300 ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-lg shadow-primary/5"
                      : "border-border bg-card hover:border-primary/40 hover:shadow-lg"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSkill(isSelected ? null : skill.name)
                    }
                    aria-expanded={isSelected}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Code2 className="h-5 w-5" />
                      </div>

                      <ArrowUpRight
                        className={`h-5 w-5 text-muted-foreground transition-transform ${
                          isSelected ? "rotate-45 text-primary" : ""
                        }`}
                      />
                    </div>

                    <h3 className="mt-5 text-lg font-bold">
                      {skill.name}
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                      {skill.category}
                    </p>

                    <p className="mt-4 text-xs font-medium text-primary">
                      {isSelected ? "Click to collapse" : "Click to learn more"}
                    </p>
                  </button>

                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 border-t border-border pt-4">
                          <p className="text-sm leading-6 text-muted-foreground">
                            {skill.description}
                          </p>

                          <span className="mt-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                            {skill.level}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Note */}
        <div className="mt-12 rounded-2xl border border-border bg-muted/30 p-6 text-center">
          <p className="text-sm leading-7 text-muted-foreground">
            I'm continuously learning, exploring new technologies,
            and improving my development skills through practical projects.
          </p>
        </div>

      </div>
    </section>
  );
}
