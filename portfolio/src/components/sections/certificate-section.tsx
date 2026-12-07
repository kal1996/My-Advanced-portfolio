
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ExternalLink, Sparkles } from "lucide-react";

const certificate = {
  title: "Your Certificate Name",
  organization: "Issuing Organization",
  date: "2026",
  image: "/certificates/certificate-1.png",
  description:
    "A certificate demonstrating my commitment to continuous learning and professional development.",
};

export default function CertificateSection() {
  return (
    <section
      id="certificates"
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="container-custom relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="h-4 w-4" />
            My Achievements
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            My <span className="gradient-text">Certificate</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">
            A reflection of my dedication to learning, developing new skills,
            and growing as a developer.
          </p>
        </motion.div>

        <div className="flex justify-center">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
              <Image
                src={certificate.image}
                alt={certificate.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Award className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {certificate.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-primary">
                    {certificate.organization}
                  </p>

                  <p className="mt-2 text-xs text-muted-foreground">
                    Issued: {certificate.date}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                {certificate.description}
              </p>

              <a
                href={certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:opacity-90"
              >
                View Certificate
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
