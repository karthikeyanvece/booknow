import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BookNow | Chennai bike & car marketplace",
  description: "A connected Chennai-first bike and car marketplace prototype.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
