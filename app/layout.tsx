import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Games Intelligence - Compare Cloud Gaming Services",
  description: "Global Cloud Gaming Intelligence & Comparison Platform. Find the best cloud gaming service: NVIDIA GeForce Now, Xbox Cloud, Boosteroid, PS Plus.",
  keywords: ["cloud gaming", "cloud games", "geforce now", "xbox cloud gaming", "boosteroid", "ps plus"],
  openGraph: {
    title: "Cloud Games Intelligence",
    description: "Compare cloud gaming services and find the best one for you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased dark">
        {children}
      </body>
    </html>
  );
}
