"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps {
    children: React.ReactNode;
    className?: string;
    /** "dark" = navy glass, "light" = white frosted glass */
    variant?: "dark" | "light";
    /** Add a visible orange accent border */
    accented?: boolean;
}

const GlassPanel = ({
    children,
    className,
    variant = "dark",
    accented = false,
}: GlassPanelProps) => {
    return (
        <div
            className={cn(
                "relative rounded-2xl backdrop-blur-md overflow-hidden",
                // variant styles
                variant === "dark"
                    ? "bg-[#0F6F73]/85 shadow-[0_8px_32px_rgba(15,111,115,0.25)]"
                    : "bg-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.08)]",
                // accent border
                accented
                    ? "border border-[#f48d60]/40"
                    : variant === "dark"
                        ? "border border-white/10"
                        : "border border-slate-200/60",
                className
            )}
        >
            {/* Subtle inner highlight at the top */}
            <div
                className={cn(
                    "absolute top-0 left-0 right-0 h-px",
                    variant === "dark"
                        ? "bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        : "bg-gradient-to-r from-transparent via-white/60 to-transparent"
                )}
            />
            {children}
        </div>
    );
};

export default GlassPanel;
