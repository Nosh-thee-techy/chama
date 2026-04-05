"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useTts() {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && !!window.speechSynthesis);
  }, []);

  const cancel = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  useEffect(() => {
    return () => cancel();
  }, [cancel]);

  const speak = useCallback(
    (text: string, lang?: string) => {
      if (typeof window === "undefined" || !window.speechSynthesis) return;
      cancel();
      const u = new SpeechSynthesisUtterance(text);
      utterRef.current = u;
      u.lang = lang ?? (document.documentElement.lang || "en-KE");
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(u);
    },
    [cancel]
  );

  return { speak, cancel, speaking, supported };
}
