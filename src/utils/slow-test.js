"use client";

import { useState, useEffect } from "react";

export default function SlowTest({
  children,
  fallback = null,
}) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return fallback;
  }

  return <>{children}</>;
}
