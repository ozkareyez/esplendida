import type { CSSProperties } from "react";

const WHITE = "rgba(255, 255, 255, 0.98)";
const GOLD = "rgba(201, 162, 75, 0.9)";

const FLAKES = [
  { left: "2%", size: "7px", duration: "12s", delay: "-3s", drift: "28px", opacity: 0.9, color: GOLD },
  { left: "6%", size: "5px", duration: "16s", delay: "-9s", drift: "-22px", opacity: 0.8, color: WHITE },
  { left: "10%", size: "8px", duration: "11s", delay: "-6s", drift: "34px", opacity: 0.85, color: WHITE },
  { left: "14%", size: "6px", duration: "15s", delay: "-12s", drift: "-30px", opacity: 0.8, color: GOLD },
  { left: "18%", size: "9px", duration: "10s", delay: "-2s", drift: "24px", opacity: 0.95, color: WHITE },
  { left: "22%", size: "5px", duration: "18s", delay: "-15s", drift: "-18px", opacity: 0.75, color: WHITE },
  { left: "26%", size: "7px", duration: "13s", delay: "-8s", drift: "32px", opacity: 0.9, color: GOLD },
  { left: "30%", size: "6px", duration: "17s", delay: "-4s", drift: "-26px", opacity: 0.8, color: WHITE },
  { left: "34%", size: "8px", duration: "11s", delay: "-11s", drift: "20px", opacity: 0.9, color: WHITE },
  { left: "38%", size: "5px", duration: "19s", delay: "-7s", drift: "-34px", opacity: 0.75, color: GOLD },
  { left: "42%", size: "7px", duration: "14s", delay: "-1s", drift: "26px", opacity: 0.85, color: WHITE },
  { left: "46%", size: "9px", duration: "12s", delay: "-13s", drift: "-22px", opacity: 0.95, color: WHITE },
  { left: "50%", size: "6px", duration: "16s", delay: "-5s", drift: "30px", opacity: 0.8, color: GOLD },
  { left: "54%", size: "8px", duration: "10s", delay: "-9s", drift: "-28px", opacity: 0.9, color: WHITE },
  { left: "58%", size: "5px", duration: "18s", delay: "-16s", drift: "18px", opacity: 0.75, color: WHITE },
  { left: "62%", size: "7px", duration: "13s", delay: "-3s", drift: "-32px", opacity: 0.9, color: GOLD },
  { left: "66%", size: "6px", duration: "15s", delay: "-10s", drift: "24px", opacity: 0.8, color: WHITE },
  { left: "70%", size: "9px", duration: "11s", delay: "-6s", drift: "-20px", opacity: 0.95, color: WHITE },
  { left: "74%", size: "5px", duration: "19s", delay: "-14s", drift: "34px", opacity: 0.75, color: GOLD },
  { left: "78%", size: "8px", duration: "12s", delay: "-2s", drift: "-26px", opacity: 0.9, color: WHITE },
  { left: "82%", size: "6px", duration: "17s", delay: "-8s", drift: "22px", opacity: 0.8, color: WHITE },
  { left: "86%", size: "7px", duration: "14s", delay: "-12s", drift: "-30px", opacity: 0.85, color: GOLD },
  { left: "90%", size: "9px", duration: "10s", delay: "-5s", drift: "28px", opacity: 0.95, color: WHITE },
  { left: "94%", size: "5px", duration: "18s", delay: "-15s", drift: "-18px", opacity: 0.75, color: WHITE },
  { left: "97%", size: "8px", duration: "12s", delay: "-9s", drift: "32px", opacity: 0.9, color: GOLD },
  { left: "4%", size: "6px", duration: "15s", delay: "-7s", drift: "-24px", opacity: 0.8, color: WHITE },
  { left: "48%", size: "7px", duration: "13s", delay: "-11s", drift: "26px", opacity: 0.85, color: WHITE },
  { left: "88%", size: "6px", duration: "16s", delay: "-4s", drift: "-20px", opacity: 0.8, color: GOLD },
];

export function ChristmasSnow() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          className="snowflake"
          style={
            {
              "--snow-left": flake.left,
              "--snow-size": flake.size,
              "--snow-duration": flake.duration,
              "--snow-delay": flake.delay,
              "--snow-drift": flake.drift,
              "--snow-opacity": flake.opacity,
              "--snow-color": flake.color,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
