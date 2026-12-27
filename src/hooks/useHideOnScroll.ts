import { useEffect, useState } from "react";

const TOP_ZONE = 64; // always show the nav this close to the top of the page
const MIN_MOVE = 5; // ignore tiny scroll movements so the nav doesn't flicker

// Returns true while the user scrolls down, false when they scroll up.
export function useHideOnScroll() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    function handleScroll() {
      const currentY = window.scrollY;

      if (currentY <= TOP_ZONE) {
        setIsHidden(false);
        lastY = currentY;
        return;
      }
      if (Math.abs(currentY - lastY) < MIN_MOVE) return;

      setIsHidden(currentY > lastY);
      lastY = currentY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return isHidden;
}
