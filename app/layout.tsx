import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SSL, TLS & mTLS Guide",
  description:
    "In-depth explanations, setup guides, and troubleshooting playbooks for SSL, TLS, and mutual TLS."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
