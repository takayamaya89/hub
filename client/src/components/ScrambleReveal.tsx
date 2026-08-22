import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const characters = "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ0123456789*+−/[]{}";

export function getScrambleFrame(text: string, revealed: number, random = Math.random) {
  return text.split("").map((character, index) => {
    if (character === " ") return " ";
    if (index < revealed) return character;
    if (index < revealed + 3) return characters[Math.floor(random() * characters.length)];
    return " ";
  }).join("");
}

export function ScrambleReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  const [display, setDisplay] = useState(text);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    let cursor = 0;
    const timer = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        cursor += 0.72;
        const revealed = Math.floor(cursor);
        setDisplay(getScrambleFrame(text, revealed));

        if (revealed >= text.length) {
          window.clearInterval(interval);
          setDisplay(text);
        }
      }, 26);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [delay, reducedMotion, text]);

  return <span className="scramble-reveal" aria-label={text}>{display}</span>;
}
