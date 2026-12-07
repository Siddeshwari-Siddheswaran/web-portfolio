import type { Metadata } from "next";
import CursorTrail from "@/components/CursorTrail";
import "./globals.css";

export const metadata: Metadata = { title: "Siddeshwari Siddheswaran — Engineering Lead", description: "Senior Software Engineer and Engineering Team Lead building thoughtful, scalable digital experiences.", icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><CursorTrail />{children}</body></html>; }
