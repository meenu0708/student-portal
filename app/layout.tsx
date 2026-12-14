import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Course Student Portal",
  description: "Student directory and course enrollment portal",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-100 text-slate-900">
        <header className="bg-blue-950 text-white shadow-sm">
          <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-4">
            <span className="text-lg font-semibold tracking-tight">
              Course Student Portal
            </span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
