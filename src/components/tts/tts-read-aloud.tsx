"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useTts } from "@/hooks/use-tts";
import { cn } from "@/lib/utils";

export function TtsReadAloud({
  text,
  className,
  label,
}: {
  text: string;
  className?: string;
  /** Optional short label for aria */
  label?: string;
}) {
  const { speak, cancel, speaking, supported } = useTts();
  const locale = useLocale();
  const t = useTranslations("tts");

  if (!supported) return null;

  const lang = locale === "sw" ? "sw-KE" : "en-KE";

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className={cn("gap-2", className)}
      aria-pressed={speaking}
      aria-label={label ?? t("readAloud")}
      onClick={() => {
        if (speaking) cancel();
        else speak(text, lang);
      }}
    >
      {speaking ? (
        <VolumeX className="h-4 w-4" />
      ) : (
        <Volume2 className="h-4 w-4" />
      )}
      {speaking ? t("stop") : t("listen")}
    </Button>
  );
}
