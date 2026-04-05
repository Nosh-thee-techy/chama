"use client";

import * as React from "react";
import { useRouter } from "@/i18n/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Tafuta... / Search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Chamas">
          <CommandItem onSelect={() => router.push("/chamas")}>
            Umoja Table Banking
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Messages">
          <CommandItem onSelect={() => router.push("/messages")}>
            Open inbox
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Members">
          <CommandItem onSelect={() => router.push("/members")}>
            Amina Wanjiku
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Transactions">
          <CommandItem onSelect={() => router.push("/transactions")}>
            Recent transactions
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
