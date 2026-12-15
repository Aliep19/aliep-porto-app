
"use client";

import { useMemo } from "react";
import Particles from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

export default function GlobalParticles() {
  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: {
        enable: true,
        zIndex: 0,
      },

      fpsLimit: 40,
      detectRetina: true,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,

      particles: {
        number: {
          value: 65,
          density: {
            enable: true,
          },
        },

        color: {
          value: [
            "#FFFFFF",
            "#D4D4D8",
            "#A1A1AA",
          ],
        },

        shape: {
          type: "circle",
        },

        opacity: {
          value: {
            min: 0.12,
            max: 0.55,
          },
          animation: {
            enable: true,
            speed: 0.7,
            minimumValue: 0.08,
            sync: false,
          },
        },

        size: {
          value: {
            min: 1,
            max: 2.5,
          },
          animation: {
            enable: true,
            speed: 1,
            minimumValue: 0.5,
            sync: false,
          },
        },

        move: {
          enable: true,
          direction: "bottom",
          random: true,
          straight: false,
          speed: 0.65,
          outModes: {
            default: "out",
          },
        },
      },

      interactivity: {
        events: {
          onHover: {
            enable: false,
          },
          onClick: {
            enable: false,
          },
        },
      },

      smooth: true,
    }),
    []
  );

  return (
    <Particles
      id="global-particles"
      options={options}
    />
  );
}
