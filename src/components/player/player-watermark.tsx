"use client";

import { useEffect, useState } from "react";

interface PlayerWatermarkProps {
  mark: string;
}

const positions = [
  "left-[6%] top-[12%]",
  "right-[6%] top-[18%]",
  "left-[12%] bottom-[30%]",
  "right-[10%] bottom-[27%]",
  "left-[25%] top-[35%]",
  "right-[18%] top-[42%]",
  "left-[8%] top-[52%]",
  "right-[8%] top-[8%]",
];

export default function PlayerWatermark({
  mark,
}: PlayerWatermarkProps) {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPosition((previous) => {
        const offset =
          1 + Math.floor(
            Math.random() * (positions.length - 1)
          );

        return (previous + offset) % positions.length;
      });
    }, 12000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute
      inset-0 z-20 overflow-hidden select-none"
    >
      <span
        className={`absolute max-w-[70%]
        break-all rounded-sm bg-black/25
        px-2 py-1 text-[10px] font-medium
        tracking-wide text-white/70
        sm:text-xs md:text-sm
        ${positions[position]}`}
      >
        {mark}
      </span>
    </div>
  );
}