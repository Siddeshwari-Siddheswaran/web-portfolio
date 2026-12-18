import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Siddeshwari S — Software Engineer", description: "Senior Software Engineer and Engineering Team Lead building thoughtful, scalable digital experiences." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
