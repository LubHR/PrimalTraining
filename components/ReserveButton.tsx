"use client";

import React from "react";
import { motion } from "framer-motion";
import { useUnfoldTransition } from "./TransitionContext";

interface ReserveButtonProps {
  href?: string;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export default function ReserveButton({
  href = "/book",
  className = "",
  children = "RESERVE YOUR SPOT",
  onClick,
  style,
}: ReserveButtonProps) {
  const { triggerUnfold } = useUnfoldTransition();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) onClick();
    triggerUnfold(href);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      style={style}
      className={className}
    >
      {children}
    </motion.button>
  );
}
