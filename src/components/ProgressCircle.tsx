"use client";

import React from "react";
import { motion } from "framer-motion";

interface ProgressCircleProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}

export function ProgressCircle({ percentage, size = 40, strokeWidth = 4 }: ProgressCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  // Ensure percentage stays between 0 and 100
  const safePercentage = Math.min(Math.max(percentage, 0), 100);
  const strokeDashoffset = circumference - (safePercentage / 100) * circumference;

  const isCompleted = safePercentage === 100;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        className="transform -rotate-90 drop-shadow-md"
        width={size}
        height={size}
      >
        <circle
          className="text-border"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <motion.circle
          className={isCompleted ? "text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.6)]" : "text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"}
          style={{ stroke: isCompleted ? "#22c55e" : "url(#gradient)" }}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.8, ease: "easeOut", type: "spring", bounce: 0.2 }}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {!isCompleted && (
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-start)" />
              <stop offset="100%" stopColor="var(--accent-end)" />
            </linearGradient>
          </defs>
        )}
      </svg>
      {isCompleted && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className="absolute inset-0 flex items-center justify-center text-green-500"
        >
          <svg width={size * 0.4} height={size * 0.4} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </motion.div>
      )}
    </div>
  );
}
