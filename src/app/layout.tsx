import type { Metadata } from "next";
import { BeehiveProvider } from "@/components/providers/beehive-provider";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";
export const metadata: Metadata = {
  title: "Beehive | Find the right expertise",
  description: "A prototype for discovering expertise and project knowledge.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <BeehiveProvider>
          <AppShell>{children}</AppShell>
        </BeehiveProvider>
      </body>
    </html>
  );
}
