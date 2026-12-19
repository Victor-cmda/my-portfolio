import { useEffect, useState } from "react";

/** Tracks which file (section) is at the top of the editor, plus a pseudo line number. */
export function useActiveSection(rootRef, files) {
  const [active, setActive] = useState(files[0].id);
  const [line, setLine] = useState(1);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = root.getBoundingClientRect().top + root.clientHeight * 0.3;
      let current = files[0].id;
      for (const f of files) {
        const el = document.getElementById(f.id);
        if (el && el.getBoundingClientRect().top <= top) current = f.id;
      }
      setActive(current);
      setLine(Math.floor(root.scrollTop / 24) + 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [rootRef, files]);

  return { active, line };
}
