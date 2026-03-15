"use client";

import { motion } from "framer-motion";

export default function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`relative ${className} flex items-center justify-center`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Shadow/Glow effect */}
        <defs>
          <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6C88D" />
            <stop offset="50%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#8B6D36" />
          </linearGradient>
        </defs>

        {/* Letter I */}
        <rect
          x="20"
          y="25"
          width="10"
          height="50"
          fill="url(#gold-gradient)"
          rx="1"
        />

        {/* Letter P */}
        <path
          d="M40 25H60C70 25 75 32 75 40C75 48 70 55 60 55H40V25ZM40 33V47H60C65 47 67 44 67 40C67 36 65 33 60 33H40Z"
          fill="url(#gold-gradient)"
        />

        {/* The Arrow crossing I and P */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          d="M10 65 L45 45 L85 25 M75 25 L85 25 L85 35"
          stroke="url(#gold-gradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
