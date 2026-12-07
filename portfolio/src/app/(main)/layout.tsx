
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Kalkidan | Full Stack Developer",
  description:
    "Full Stack Developer portfolio showcasing web development projects and technical skills.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "Django",
    "Spring Boot",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
