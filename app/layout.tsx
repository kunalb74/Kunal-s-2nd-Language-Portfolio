import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kunal M. Borkar | Multi Language Trainer",
  description: "Personal portfolio of Kunal M. Borkar, Trainer, showcasing Spanish and Japanese language interests and skills.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
