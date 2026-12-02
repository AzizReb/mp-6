import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "GitHub OAuth" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
      <html lang="en">
      <body style={{ margin: "0%", backgroundColor: "#f6f8fa", color: "#24292f", font: "calc(2px + 1vw) ui-monospace, Menlo, monospace" }}>
      {children}
      </body>
      </html>
  );
}