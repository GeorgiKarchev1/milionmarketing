"use client";

import dynamic from "next/dynamic";
import { type ComponentProps, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

interface VideoPlayerProps extends ComponentProps<typeof ReactPlayer> {
  className?: string;
  src: string;
}

export function VideoPlayer({ className, src, ...props }: VideoPlayerProps) {
  const [isInteractive, setIsInteractive] = useState(false);
  
  const isInstagram = useMemo(() => {
    return src.includes("instagram.com");
  }, [src]);

  if (isInstagram) {
    const cleanUrl = src.split("?")[0];
    const embedUrl = cleanUrl.endsWith("/") ? `${cleanUrl}embed` : `${cleanUrl}/embed`;

    return (
      <div 
        className={cn("w-full h-full bg-black relative group", className)}
        onMouseLeave={() => setIsInteractive(false)}
      >
        <iframe
          src={embedUrl}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-300",
            isInteractive ? "pointer-events-auto" : "pointer-events-none"
          )}
          frameBorder="0"
          scrolling="no"
          {...({ allowtransparency: "true" } as any)}
          allow="encrypted-media"
        />
        
        {/* Overlay to handle interaction and allow scrolling */}
        {!isInteractive && (
          <div 
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/10 cursor-pointer"
            onClick={() => setIsInteractive(true)}
          >
             <div className="bg-black/50 p-3 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-xs font-medium px-2">Click to Interact</span>
             </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn("relative w-full h-full overflow-hidden", className)}>
         <ReactPlayer 
            src={src} 
            className="absolute top-0 left-0"
            width="100%"
            height="100%"
            {...props} 
         />
    </div>
  );
}
