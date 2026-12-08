/**
 * Small React hooks used by the header. A "hook" is a function starting with
 * "use" that lets a component read some changing value (and re-render when
 * it changes).
 */
import { useSyncExternalStore } from "react";
import { useTheme } from "@mui/material";
import { useCartStore } from "@/store/useCartStore";

/** The header's colours, read from the MUI theme (src/theme). */
export function useNavColors() {
  const theme = useTheme();
  return {
    theme,
    INK: theme.palette.text.primary,
    RUST: theme.palette.text.secondary,
    PAPER: theme.palette.background.default,
    ACCENT: theme.palette.primary.main,
    LINE: theme.palette.divider,
  };
}

// Scroll position as an external store, so the header can switch from
// transparent (over the homepage video) to solid once the page scrolls.
const subscribeScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};

/** True once the page has scrolled more than 24px. */
export function useScrolled() {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 24,
    () => false,
  );
}

/**
 * Number of items in the cart.
 * totalItems() reads the cart from localStorage (zustand persist), which the
 * server can't see. Show 0 until the browser has hydrated, so the first client
 * render matches the server HTML (otherwise React reports a hydration error).
 */
export function useCartCount() {
  const storedItems = useCartStore((state) => state.totalItems());
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  return hydrated ? storedItems : 0;
}
