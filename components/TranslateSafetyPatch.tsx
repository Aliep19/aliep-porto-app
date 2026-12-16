"use client";

import { useEffect } from "react";

export function TranslateSafetyPatch() {
  useEffect(() => {
    if (typeof Node === "undefined") return;

    const originalRemoveChild = Node.prototype.removeChild;
    Node.prototype.removeChild = function <T extends Node>(child: T): T {
      if (child.parentNode !== this) {
        return child;
      }
      return originalRemoveChild.call(this, child) as T;
    };

    return () => {
      Node.prototype.removeChild = originalRemoveChild;
    };
  }, []);

  return null;
}