"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
};

export default function BackgroundVideo({
  src,
  poster,
  className,
  priority = false,
}: {
  src: string;
  poster: string;
  className?: string;
  priority?: boolean;
}) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 900px)");
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;

    const update = () => {
      const slowConnection =
        connection?.saveData === true ||
        connection?.effectiveType === "slow-2g" ||
        connection?.effectiveType === "2g";
      setEnabled(!motionQuery.matches && desktopQuery.matches && !slowConnection);
    };

    update();
    motionQuery.addEventListener("change", update);
    desktopQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      desktopQuery.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) {
    return (
      <Image
        src={poster}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        quality={75}
        className={className}
      />
    );
  }

  return (
    <video
      className={className}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
