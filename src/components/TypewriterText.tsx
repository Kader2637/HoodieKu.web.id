"use client";

import { useEffect, useState, useRef } from "react";

interface TypewriterTextProps {
  phrases: string[];
  /** ms per character when typing */
  typeSpeed?: number;
  /** ms per character when erasing */
  eraseSpeed?: number;
  /** ms to pause after fully typed */
  pauseAfterType?: number;
  /** ms to pause after fully erased before next phrase */
  pauseAfterErase?: number;
  className?: string;
  cursorClassName?: string;
}

export default function TypewriterText({
  phrases,
  typeSpeed = 70,
  eraseSpeed = 40,
  pauseAfterType = 1800,
  pauseAfterErase = 400,
  className = "",
  cursorClassName = "",
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [showCursor, setShowCursor] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Blinking cursor
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const current = phrases[phraseIndex % phrases.length];

    if (isTyping) {
      if (displayed.length < current.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, typeSpeed);
      } else {
        // Fully typed — pause then switch to erasing
        timeoutRef.current = setTimeout(() => setIsTyping(false), pauseAfterType);
      }
    } else {
      if (displayed.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed((v) => v.slice(0, v.length - 1));
        }, eraseSpeed);
      } else {
        // Fully erased — pause then next phrase
        timeoutRef.current = setTimeout(() => {
          setPhraseIndex((i) => (i + 1) % phrases.length);
          setIsTyping(true);
        }, pauseAfterErase);
      }
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, isTyping, phraseIndex, phrases, typeSpeed, eraseSpeed, pauseAfterType, pauseAfterErase]);

  return (
    <span className={className}>
      {displayed}
      <span
        className={`inline-block w-[3px] h-[1em] ml-0.5 align-middle rounded-sm transition-opacity duration-100 ${
          showCursor ? "opacity-100" : "opacity-0"
        } ${cursorClassName}`}
        aria-hidden="true"
      />
    </span>
  );
}
