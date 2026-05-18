import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationOptions {
  trigger?: string | React.RefObject<HTMLElement>;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  markers?: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
}

export function useScrollAnimation(
  callback: (trigger: ScrollTrigger) => void,
  options: ScrollAnimationOptions = {}
) {
  const {
    trigger,
    start = "top center",
    end = "bottom center",
    scrub = 1,
    markers = false,
    onEnter,
    onLeave,
  } = options;

  useEffect(() => {
    let triggerElement = trigger;
    
    if (trigger instanceof Object && "current" in trigger) {
      triggerElement = trigger.current;
    }

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerElement,
      start,
      end,
      scrub,
      markers,
      onEnter,
      onLeave,
      onUpdate: (self) => callback(self),
    });

    return () => scrollTrigger.kill();
  }, [trigger, start, end, scrub, markers, onEnter, onLeave, callback]);
}

export { ScrollTrigger };
