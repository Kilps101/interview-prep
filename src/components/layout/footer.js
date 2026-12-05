// components/Footer.tsx
import { Suspense } from "react";
import CurrentYear from "@/utils/current-year";
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div>
        <div>
          {/* Brand / Copyright */}
          <p>
            &copy;{" "}
            <Suspense fallback="">
              <CurrentYear />{" "}
            </Suspense>
            Your Brand Name. All rights reserved.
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
