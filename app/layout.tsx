import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "R&P Cremestep Collection | Premium Shoes Nairobi",
  description:
    "Shop premium sneakers, official wear, and casual shoes in Nairobi. Quality, comfort, and style delivered.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}