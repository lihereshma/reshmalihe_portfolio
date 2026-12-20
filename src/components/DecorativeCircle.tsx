import { useEffect, useRef } from "react";

type DecorativeCircleProps = {
  className: string;
  delay?: string;
};

function DecorativeCircle({ className, delay = "0s" }: DecorativeCircleProps) {
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = circleRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let frame = 0;
    const updatePosition = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = element.getBoundingClientRect();
        const distanceFromCenter = rect.top + rect.height / 2 - window.innerHeight / 2;
        const offset = Math.max(-18, Math.min(18, -distanceFromCenter * 0.045));
        element.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={circleRef} aria-hidden="true" className={className}>
      <div
        className="portfolio-floating-circle h-full w-full rounded-full border border-darkGray"
        style={{ animationDelay: delay }}
      />
    </div>
  );
}

export default DecorativeCircle;
