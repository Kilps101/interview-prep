// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 text-gray-600">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Brand / Copyright */}
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Your Brand Name. All rights reserved.
          </p>

          {/* Navigation Links */}
          <nav className="flex gap-6 text-sm">
            <Link href="/about" className="hover:text-gray-900">
              About
            </Link>
            <Link href="/privacy" className="hover:text-gray-900">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-gray-900">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
