import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrivacyDNS — Anonymous Domain Availability Checker",
  description: "Check domain availability without registrars tracking or front-running your searches. Proxy-based, private, and secure."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8693ee9a-64eb-48fb-b898-02f541913f31"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
