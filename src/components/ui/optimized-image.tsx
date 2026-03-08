"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface OptimizedImageProps extends ImageProps {
    containerClassName?: string;
    fallbackSrc?: string;
}

export function OptimizedImage({
    src,
    alt,
    className,
    containerClassName,
    fallbackSrc = "https://images.unsplash.com/photo-1515183929125-b7652e8c5e7c",
    ...props
}: OptimizedImageProps) {
    const [isLoading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    return (
        <div className={cn("overflow-hidden bg-brand-navy-50", containerClassName)}>
            <Image
                src={error ? fallbackSrc : src}
                alt={alt}
                className={cn(
                    "duration-700 ease-in-out",
                    isLoading ? "scale-105 blur-lg grayscale" : "scale-100 blur-0 grayscale-0",
                    className
                )}
                onLoad={() => setLoading(false)}
                onError={() => setError(true)}
                {...props}
            />
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-brand-navy-50/50">
                    <div className="w-8 h-8 border-4 border-brand-navy-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}
        </div>
    );
}
