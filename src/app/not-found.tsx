import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | BMS School",
  description: "The page you are looking for does not exist or has been moved.",
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-gray-50 border border-gray-200 rounded-2xl shadow-lg p-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#354550]/10 text-[#354550] mb-6">
          <span className="text-3xl font-bold">404</span>
        </div>
        <h1 className="text-2xl font-bold text-[#354550] mb-3">Page Not Found</h1>
        <p className="text-gray-600 mb-8 text-sm">
          Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link
          href="/"
          className="inline-block w-full py-3 px-6 text-white bg-[#354550] hover:bg-[#25323a] font-medium rounded-xl shadow-md transition-all duration-200"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
