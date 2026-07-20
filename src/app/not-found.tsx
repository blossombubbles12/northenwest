import { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main className="min-h-screen flex items-center justify-center pt-20 bg-white">
          <div className="text-center px-6">
            <h1 className="text-8xl font-heading font-extrabold text-[#C9A227] mb-6">
              404
            </h1>
            <h2 className="text-3xl font-heading font-bold text-[#1B4332] mb-4">
              Page Not Found
            </h2>
            <p className="text-base text-[#1B4332]/60 max-w-md mx-auto mb-10 leading-relaxed">
              The page you are looking for does not exist or has been moved.
              Please check the URL or return to our homepage.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-3 bg-[#C9A227] text-[#1B4332] px-10 py-4 font-heading font-semibold text-sm tracking-wide hover:bg-[#D4B44A] transition-all duration-300 shadow-lg shadow-[#C9A227]/25"
            >
              Return Home
            </Link>
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
