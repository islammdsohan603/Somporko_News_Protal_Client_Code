import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "সম্পর্ক — পেশাদার নিউজ ও ব্লগ পোর্টাল",
  description: "সম্পর্ক একটি পেশাদার নিউজ এবং ব্লগ প্ল্যাটফর্ম যা সঠিক, সময়োপযোগী এবং প্রভাবশালী সাংবাদিকতা প্রদানের জন্য নিবেদিত।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Providers>
          <TopBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
