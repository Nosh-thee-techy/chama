"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { avatarUrlForSeed } from "@/lib/avatar-url";
import { TtsReadAloud } from "@/components/tts/tts-read-aloud";

type Thread = {
  id: string;
  kind: "group" | "dm";
  name: string;
  preview: string;
  updatedAt: string;
  unread?: number;
};

const MOCK_THREADS: Thread[] = [
  {
    id: "t1",
    kind: "group",
    name: "Umoja Table Banking",
    preview: "Treasurer: Next meeting Saturday 10am CBD.",
    updatedAt: "2h",
    unread: 2,
  },
  {
    id: "t2",
    kind: "group",
    name: "Women Investors — Westlands",
    preview: "Photo: receipt uploaded for Feb contribution.",
    updatedAt: "5h",
  },
  {
    id: "t3",
    kind: "dm",
    name: "Grace Muthoni",
    preview: "Thanks for approving the loan schedule 🙏",
    updatedAt: "1d",
    unread: 1,
  },
  {
    id: "t4",
    kind: "dm",
    name: "David Otieno",
    preview: "Can we shift payout to Tuesday?",
    updatedAt: "2d",
  },
];

const MOCK_CHAT = [
  { id: "m1", from: "them", text: "Karibu! Agenda ya wiki hii ni michango na ripoti." },
  { id: "m2", from: "me", text: "Sounds good — I’ll upload my slip before Friday." },
  { id: "m3", from: "them", text: "Perfect. M-Pesa paybill is on the group profile." },
];

export default function MessagesPage() {
  const t = useTranslations("messaging");
  const [activeId, setActiveId] = useState(MOCK_THREADS[0]?.id ?? "");
  const active = useMemo(
    () => MOCK_THREADS.find((x) => x.id === activeId) ?? MOCK_THREADS[0],
    [activeId]
  );

  const [draft, setDraft] = useState("");
  const [msgs, setMsgs] = useState(MOCK_CHAT);

  useEffect(() => {
    setMsgs(MOCK_CHAT);
    setDraft("");
  }, [activeId]);

  const summaryText = useMemo(() => {
    if (!active) return "";
    return `${active.name}. ${active.preview}`;
  }, [active]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 lg:h-[min(720px,calc(100vh-8rem))] lg:flex-row">
      <Card className="flex w-full flex-col lg:max-w-sm lg:shrink-0">
        <CardHeader className="border-b border-[var(--border)] pb-3">
          <CardTitle className="text-base">{t("inboxTitle")}</CardTitle>
          <p className="text-sm text-[var(--text-secondary)]">{t("inboxSub")}</p>
        </CardHeader>
        <ScrollArea className="h-[min(360px,50vh)] lg:h-full lg:max-h-none">
          <div className="flex flex-col gap-1 p-2">
            {MOCK_THREADS.map((thread) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => setActiveId(thread.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition-colors duration-100",
                  thread.id === activeId
                    ? "bg-[var(--accent-green-soft)] ring-1 ring-green-500/30"
                    : "hover:bg-[var(--nav-hover)]"
                )}
              >
                <img
                  src={avatarUrlForSeed(thread.id + thread.name)}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full ring-2 ring-green-500/40"
                  width={40}
                  height={40}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold">{thread.name}</span>
                    <span className="shrink-0 text-[10px] text-[var(--text-muted)]">
                      {thread.updatedAt}
                    </span>
                  </div>
                  <p className="truncate text-xs text-[var(--text-secondary)]">
                    {thread.preview}
                  </p>
                  {thread.unread ? (
                    <span className="mt-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-green-500 px-1.5 text-[10px] font-bold text-black">
                      {thread.unread}
                    </span>
                  ) : null}
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </Card>

      <Card variant="elevated" className="flex min-h-[320px] flex-1 flex-col">
        <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 border-b border-[var(--border)]">
          <div>
            <CardTitle className="text-lg">{active?.name}</CardTitle>
            <p className="text-sm text-[var(--text-secondary)]">
              {active?.kind === "group" ? t("badgeGroup") : t("badgeDm")}
            </p>
          </div>
          {summaryText ? (
            <TtsReadAloud text={summaryText} className="shrink-0" />
          ) : null}
        </CardHeader>
        <ScrollArea className="min-h-[200px] flex-1 p-4">
          <div className="flex flex-col gap-3">
            {msgs.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                  m.from === "me"
                    ? "ml-auto bg-green-500 text-black"
                    : "mr-auto border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)]"
                )}
              >
                {m.text}
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="border-t border-[var(--border)] p-3">
          <form
            className="flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.trim()) return;
              setMsgs((prev) => [
                ...prev,
                {
                  id: `local-${Date.now()}`,
                  from: "me" as const,
                  text: draft.trim(),
                },
              ]);
              setDraft("");
            }}
          >
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t("placeholder")}
              className="flex-1"
              aria-label={t("placeholder")}
            />
            <Button type="submit" className="shrink-0 gap-2">
              <Send className="h-4 w-4" />
              {t("send")}
            </Button>
          </form>
          <p className="mt-2 text-center text-xs text-[var(--text-muted)]">
            {t("demoNote")}
          </p>
        </div>
      </Card>
    </div>
  );
}
