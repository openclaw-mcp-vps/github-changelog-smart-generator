import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog AI — AI-powered changelog from git commits",
  description:
    "Analyzes git commits and PRs to automatically generate customer-facing changelogs with proper categorization and impact assessment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="5996606a-9d85-40d4-9414-891a393bbaef"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
