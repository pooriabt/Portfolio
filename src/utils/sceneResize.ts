import { updateSizing, UpdateSizingParams } from "./sizingCalculations";

/**
 * Runs initial sizing and attaches a window resize listener,
 * returning a cleanup function to remove the listener.
 */
export function setupSceneResize(getParams: () => UpdateSizingParams): {
  triggerResize: () => void;
  cleanup: () => void;
} {
  const handleResize = () => updateSizing(getParams());
  handleResize();
  window.addEventListener("resize", handleResize);
  return {
    triggerResize: handleResize,
    cleanup: () => window.removeEventListener("resize", handleResize),
  };
}
