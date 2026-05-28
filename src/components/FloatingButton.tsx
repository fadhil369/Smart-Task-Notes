"use client";

import React from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface FloatingButtonProps {
  onClick: () => void;
  icon?: React.ReactNode;
}

export function FloatingButton({ onClick, icon = <Plus size={28} /> }: FloatingButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      onClick={onClick}
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-14 h-14 bg-gradient-accent text-white rounded-full flex items-center justify-center shadow-[0_4px_14px_rgba(59,130,246,0.5)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.6)] transition-shadow z-50"
    >
      {icon}
    </motion.button>
  );
}
