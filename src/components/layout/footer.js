// components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div>
        <div>
          {/* Brand / Copyright */}
          <p>
            &copy; {new Date().getFullYear()} Your Brand Name. All rights
            reserved.
          </p>

          {/* Navigation Links */}
          <nav>
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
