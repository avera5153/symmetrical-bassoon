"use client";

import { useEffect } from "react";

export default function Backgroundcolor() {
  useEffect(() => {
    // Apply a soft linear gradient
    document.body.style.background =
      "linear-gradient(to bottom right, #fceabb, #f8b500)";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";

    // Cleanup so that when the component is unmounted
    return () => {
      if (typeof document !== "undefined") {
        // Reset styles when component unmounts
        document.body.style.background = "";
        document.body.style.backgroundAttachment = "";
        document.body.style.backgroundRepeat = "";
        document.body.style.backgroundSize = "";
      }
    };
  }, []);
  return null;
}
