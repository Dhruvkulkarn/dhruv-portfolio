import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhruv N K | Full-Stack Developer & Applied AI Engineer",

  description:
    "Portfolio of Dhruv N K — Full-Stack Developer and Applied AI Engineer building AI-powered applications, interactive systems and modern web experiences.",

  keywords: [
    "Dhruv N K",
    "Full Stack Developer",
    "Applied AI Engineer",
    "Next.js Developer",
    "React Developer",
    "FastAPI Developer",
    "AI Developer",
    "Portfolio",
  ],

  authors: [
    {
      name: "Dhruv N K",
    },
  ],

  creator: "Dhruv N K",

  openGraph: {
    title: "Dhruv N K | Developer Portfolio",

    description:
      "Full-Stack Developer & Applied AI Engineer building intelligent and interactive software.",

    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}

        <div
          className="noise-overlay"
          aria-hidden="true"
        />
      </body>
    </html>
  );
}