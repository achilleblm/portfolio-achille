"use client";
import { useEffect } from "react";

/** A short note for the developers who open the console. */
export default function ConsoleHello() {
  useEffect(() => {
    const w = window as Window & { __hello?: boolean };
    if (w.__hello) return;
    w.__hello = true;
    console.log(
      "%cAchille Balme%c\nTu regardes sous le capot ? Bonne idée.\nCode source : https://github.com/achilleblm/portfolio-achille\nÉcris-moi : achille.balme@gmail.com · Raccourci : ⌘K",
      "font: 700 18px system-ui; color: #4f6bff", "font: 13px/1.6 ui-monospace, monospace",
    );
  }, []);
  return null;
}
