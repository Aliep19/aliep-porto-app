"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface HeroBackgroundSliderProps {
  images: string[];
  intervalMs?: number;
}

export function HeroBackgroundSlider({
  images,
  intervalMs = 5000,
}: HeroBackgroundSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      {images.slice(0, 2).map((src, index) => {
        const isActive = index === activeIndex;

        return (
          <Image
            key={src}
            src={src}
            alt=""
            aria-hidden="true"
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover object-center grayscale transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-25" : "opacity-0"
            }`}
          />
        );
      })}

      {/* Gradient Overlay agar menyatu mulus dengan background hitam */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/85 to-[#09090B]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/70" />
    </div>
  );
}