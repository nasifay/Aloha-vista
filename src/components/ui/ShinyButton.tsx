import React from 'react';
import { cn } from '@/lib/utils';

interface ShinyButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const ShinyButton = ({
  children,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}: ShinyButtonProps) => {
  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={cn(
        "bg-[#0F6F73] text-white px-8 py-2 text-sm font-semibold rounded-full",
        "hover:bg-[#0d5a5d] transition-all duration-300 ease-in-out cursor-pointer",
        "relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:-translate-x-full before:animate-[shimmer_2s_infinite]",
        "hover:shadow-[0_0_30px_rgba(244,141,96,0.5),0_0_60px_rgba(244,141,96,0.3)]",
        "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:shadow-none",
        className
      )}
    >
      {children}
    </button>
  );
};

export default ShinyButton;
