import { geistSans, geistMono } from "@/styles/fonts";
import "./globals.css";

export const metadata = {
  title: "Interview Prep",
  description:
    "Be ready for your next interview with our comprehensive prep resources.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
