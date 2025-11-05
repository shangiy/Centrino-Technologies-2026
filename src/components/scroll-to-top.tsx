"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const toggleVisibility = () => {
    const scrolled = document.documentElement.scrollTop;
    if (scrolled > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const handleScroll = () => {
    toggleVisibility();
    const scrollPx = document.documentElement.scrollTop;
    const winHeightPx =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
    setProgress(parseInt(scrolled, 10));
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const progressStyle = {
    background: `conic-gradient(hsl(var(--primary)) ${progress}%, hsl(var(--border)) ${progress}%)`,
  };

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        "fixed bottom-8 right-8 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full p-1 transition-all duration-300",
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0",
      )}
      style={progressStyle}
      aria-label="Scroll to top"
    >
      <div className="flex h-full w-full items-center justify-center rounded-full bg-background">
        <ArrowUp className="h-6 w-6 text-primary" />
      </div>
    </button>
  );
}
