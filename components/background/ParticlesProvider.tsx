
"use client";

import type { ReactNode } from "react";
import { ParticlesProvider } from "@tsparticles/react";
import type { Engine } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

type Props = {
  children: ReactNode;
};

// Initialize tsParticles engine once
const initializeParticles = async (
  engine: Engine
): Promise<void> => {
  await loadSlim(engine);
};

export default function GlobalParticlesProvider({
  children,
}: Props) {
  return (
    <ParticlesProvider init={initializeParticles}>
      {children}
    </ParticlesProvider>
  );
}
