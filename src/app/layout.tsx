import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nursing Alga Next",
  description: "Nursing Alga Next — Download the Android app for nursing courses, test series and study materials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="antialiased" dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      {children}
    </html>
  );
}
