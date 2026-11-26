
"use client";

import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

import type { Engine, ISourceOptions } from "@tsparticles/engine";

// Initialize engine
const particlesInit = async (engine: Engine): Promise<void> => {
  await loadSlim(engine);
};

// Particle configuration
const particleOptions: ISourceOptions = {
  fullScreen: {
    enable: false,
  },

  fpsLimit: 60,
  detectRetina: true,

  particles: {
    number: {
      value: 55,
      density: {
        enable: true,
      },
    },

    color: {
      value: ["#ffffff", "#a1a1aa", "#71717a"],
    },

    opacity: {
      value: {
        min: 0.08,
        max: 0.4,
      },
      animation: {
        enable: true,
        speed: 0.5,
        sync: false,
      },
    },

    size: {
      value: {
        min: 0.5,
        max: 2,
      },
    },

    move: {
      enable: true,
      speed: 0.3,
      direction: "none",
      random: true,
      straight: false,
      outModes: {
        default: "out",
      },
    },

    links: {
      enable: true,
      distance: 150,
      color: "#a1a1aa",
      opacity: 0.07,
      width: 0.6,
    },
  },

  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "grab",
      },
    },

    modes: {
      grab: {
        distance: 140,
        links: {
          opacity: 0.18,
        },
      },
    },
  },
};

export default function SpaceBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">

      <ParticlesProvider init={particlesInit}>
        <Particles
          id="space-background"
          options={particleOptions}
          className="absolute inset-0"
        />
      </ParticlesProvider>

    </div>
  );
}
