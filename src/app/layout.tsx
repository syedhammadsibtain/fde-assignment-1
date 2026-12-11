import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Create decks for quick flashcard review.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="masthead">
          <Link href="/">StudySprint</Link>
        </header>
        {children}
      </body>
    </html>
  );
}
