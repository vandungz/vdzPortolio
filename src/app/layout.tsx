import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nguyen Van Dung — Frontend Engineer",
  description:
    "Frontend engineer in Da Nang, Vietnam. Selected work, process, experience, and contact details.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
