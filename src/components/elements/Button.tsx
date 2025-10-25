"use client";

import React from "react";

interface PrimaryButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const Button: React.FC<PrimaryButtonProps> = ({
  label,
  onClick,
  type = "button",
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-[#002d52] hover:bg-[#a26928] text-white font-semibold uppercase text-xs tracking-widest px-6 py-3 rounded-md mt-2 md:mt-5 transition-all shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:shadow-[0_0_15px_rgba(162,105,40,0.5)] ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;
