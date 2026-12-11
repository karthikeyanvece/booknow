import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "booknow | Your city, your ride", description: "A Chennai-first ride booking marketplace concept for bikes and cars." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
