
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<number | null>(
    null
  );

  const selected = projects.find(
    (project) => project.id === selectedProject
  );

  useEffect(() => {
    if (selectedProject === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const currentIndex = projects.findIndex(
        (project) => project.id === selectedProject
      );

      if (event.key === "Escape") {
        setSelectedProject(null);
      }

      if (event.key === "ArrowLeft") {
        const previousIndex =
          (currentIndex - 1 + projects.length) % projects.length;
        setSelectedProject(projects[previousIndex].id);
      }

      if (event.key === "ArrowRight") {
        const nextIndex = (currentIndex + 1) % projects.length;
        setSelectedProject(projects[nextIndex].id);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  const navigateProject = (direction: "previous" | "next") => {
    const currentIndex = projects.findIndex(
      (project) => project.id === selectedProject
    );
    const offset = direction === "previous" ? -1 : 1;
    const nextIndex =
      (currentIndex + offset + projects.length) % projects.length;
    setSelectedProject(projects[nextIndex].id);
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 font-medium text-primary">
            My Recent Work
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Featured Projects
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Explore some of the projects I've built while developing
            my skills and learning new technologies.
          </p>
        </div>

        {/* Project Cards */}
        <motion.div
          layout
          className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-xl"
              >
                {/* Project Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {project.featured && (
                    <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      Featured
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project.id)}
                    className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100 focus-visible:bg-black/35 focus-visible:opacity-100"
                    aria-label={`Open details for ${project.title}`}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-lg">
                      View project
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>

                {/* Project Information */}
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold">
                      {project.title}
                    </h3>

                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {project.category}
                    </span>
                  </div>

                  <p className="min-h-12 text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Project Actions */}
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project.id)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      View Details
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                    >
                      GitHub
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Details Dialog */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-dialog-title"
                className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8"
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                onClick={(event) => event.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 rounded-full border border-border p-2 transition-colors hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Project Image */}
                <div className="relative mb-6 aspect-video overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={selected.image}
                    alt={`${selected.title} screenshot`}
                    fill
                    sizes="(max-width: 768px) 90vw, 640px"
                    className="object-cover"
                  />
                </div>

                <span className="text-sm font-medium text-primary">
                  {selected.category}
                </span>

                <h3
                  id="project-dialog-title"
                  className="mt-2 text-2xl font-bold"
                >
                  {selected.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {selected.details}
                </p>

                {/* Technologies Used */}
                <h4 className="mt-6 font-semibold">
                  Technologies Used
                </h4>

                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-primary/10 px-3 py-2 text-xs font-medium text-primary"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Dialog Actions */}
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                  >
                    View GitHub Repository
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  {selected.liveUrl && (
                    <Link
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition hover:bg-muted"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                  <button
                    type="button"
                    onClick={() => navigateProject("previous")}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:border-primary hover:text-primary"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateProject("next")}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:border-primary hover:text-primary"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
