import { useScroll, useTransform, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function ScrollTireTrack() {
  const { scrollYProgress } = useScroll();
  
  // Calculate percentage for position (offset slightly so bike doesn't clip off-screen)
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "96%"]);
  
  // Rotate wheels based on scroll progress (e.g. 3600 degrees = 10 full rotations)
  const wheelRotate = useTransform(scrollYProgress, [0, 1], [0, 5400]);

  // Track width of the tire tread line
  const trackWidth = useTransform(scrollYProgress, [0, 1], ["2%", "97%"]);

  // Calculate percentage text
  const percentText = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}%`);

  // Track if page is scrollable to avoid rendering when there's nothing to scroll
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const checkScrollable = () => {
      setIsScrollable(
        document.documentElement.scrollHeight > window.innerHeight + 50
      );
    };

    checkScrollable();
    window.addEventListener("resize", checkScrollable);
    
    // Check again after a short delay for dynamic content loads
    const timer = setTimeout(checkScrollable, 500);

    // Observe body height changes
    const observer = new ResizeObserver(checkScrollable);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("resize", checkScrollable);
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  if (!isScrollable) return null;

  return (
    <div 
      aria-hidden 
      className="fixed bottom-0 left-0 right-0 z-50 h-7 bg-paper/90 border-t border-blueprint/20 backdrop-blur-[2px] pointer-events-none select-none overflow-hidden hidden sm:block"
    >
      {/* Blueprint Gridline */}
      <div className="absolute top-[13px] left-0 right-0 h-[1px] bg-blueprint/25 border-b border-dashed border-blueprint/15" />
      
      {/* Tire Tread Track Trail (Grows as you scroll) */}
      <motion.div 
        className="absolute top-[10px] left-0 h-[7px] tire-track origin-left"
        style={{ width: trackWidth }}
      />

      {/* Motobike Silhouette Rider */}
      <motion.div
        className="absolute top-[2px] -ml-[14px] flex flex-col items-center justify-center"
        style={{ left: x }}
      >
        <svg
          viewBox="0 0 40 22"
          className="h-[18px] w-[32px] text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          {/* Main Frame / Chassis */}
          <path d="M12 17 L20 17 L25 11 L19 6 L12 12 Z M20 17 L27 17 M25 11 L16 11" />
          
          {/* Fuel Tank */}
          <path d="M14 10 C16 8, 22 8, 24 10 C24 10, 24 12, 22 13 C20 14, 15 14, 14 10 Z" fill="currentColor" fillOpacity="0.1" />
          
          {/* Seat */}
          <path d="M10 11 L15 11" strokeWidth="1.8" />
          
          {/* Handlebars & Fork */}
          <path d="M25 11 L27 6 M26 7 L29 7" />
          
          {/* Engine block schematic (small gears/cylinder) */}
          <rect x="16" y="12" width="5" height="4" rx="0.5" fill="currentColor" fillOpacity="0.4" />
          <path d="M18 12 L18 10 M19 12 L19 10" strokeWidth="1.5" />
          
          {/* Exhaust Pipe */}
          <path d="M16 16 L10 16 C9 16, 7 15, 6 15" strokeWidth="0.8" />
          
          {/* Front Wheel & Spokes */}
          <motion.g style={{ rotate: wheelRotate, originX: "27px", originY: "16px" }}>
            <circle cx="27" cy="16" r="5" strokeWidth="1.5" />
            <circle cx="27" cy="16" r="1.2" fill="currentColor" />
            <line x1="27" y1="11" x2="27" y2="21" strokeWidth="0.6" />
            <line x1="22" y1="16" x2="32" y2="16" strokeWidth="0.6" />
            <line x1="23.5" y1="12.5" x2="30.5" y2="19.5" strokeWidth="0.6" />
            <line x1="23.5" y1="19.5" x2="30.5" y2="12.5" strokeWidth="0.6" />
          </motion.g>
          
          {/* Rear Wheel & Spokes */}
          <motion.g style={{ rotate: wheelRotate, originX: "11px", originY: "16px" }}>
            <circle cx="11" cy="16" r="5" strokeWidth="1.5" />
            <circle cx="11" cy="16" r="1.2" fill="currentColor" />
            <line x1="11" y1="11" x2="11" y2="21" strokeWidth="0.6" />
            <line x1="6" y1="16" x2="16" y2="16" strokeWidth="0.6" />
            <line x1="7.5" y1="12.5" x2="14.5" y2="19.5" strokeWidth="0.6" />
            <line x1="7.5" y1="19.5" x2="14.5" y2="12.5" strokeWidth="0.6" />
          </motion.g>
          
          {/* Rider Silhouette (simplified vintage outline) */}
          <path 
            d="M 12 11 Q 14 7, 18 6 Q 23 6, 26 8 L 27 6 M 18 6 Q 16 3, 18 2 Q 20 1, 20 3 Q 19 5, 18 6" 
            strokeWidth="0.8"
          />
        </svg>
      </motion.div>
      
      {/* Scroll indicator overlay numbers */}
      <div className="absolute right-3 top-[5px] font-mono-tech text-[8px] tracking-[0.2em] text-blueprint/50 select-none">
        MOTO-GAUGE: <motion.span>{percentText}</motion.span>
      </div>
    </div>
  );
}
