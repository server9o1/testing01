import { useEffect } from "react";

/**
 * Light-touch deterrent: blocks right-click and common
 * devtools/view-source shortcuts. Not a real security boundary —
 * anything sent to the browser is ultimately inspectable.
 */
export function SecurityGuard() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      // F12
      if (e.key === "F12") {
        e.preventDefault();
        return;
      }
      // Ctrl/Cmd + U → view source
      if ((e.ctrlKey || e.metaKey) && key === "u") {
        e.preventDefault();
        return;
      }
      // Ctrl/Cmd + S → save page
      if ((e.ctrlKey || e.metaKey) && key === "s") {
        e.preventDefault();
        return;
      }
      // Ctrl/Cmd + Shift + I / J / C → devtools / console / inspect
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c"].includes(key)) {
        e.preventDefault();
        return;
      }
      // Cmd + Opt + I / J / C (Mac devtools)
      if (e.metaKey && e.altKey && ["i", "j", "c"].includes(key)) {
        e.preventDefault();
        return;
      }
    };

    window.addEventListener("contextmenu", onContextMenu);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return null;
}
