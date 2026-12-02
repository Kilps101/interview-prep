import { geistSans, geistMono } from "@/app/ui/fonts";
import "./globals.css";

export const metadata = {
  title: "Interview Prep",
  description: "Be ready for your next interview with our comprehensive prep resources.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
