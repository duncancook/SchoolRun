import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SchoolRun — Never miss a school thing again",
  description:
    "AI-powered app that reads your school emails and organises everything into tasks and a weekly itinerary. Drop the mental load.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
