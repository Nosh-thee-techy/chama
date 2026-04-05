"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { avatarUrlForUser } from "@/lib/avatar-url";
import type { User } from "@/lib/types";
import { cn } from "@/lib/utils";

export function UserAvatar({
  user,
  className,
}: {
  user: Pick<User, "id" | "email" | "firstName" | "lastName" | "avatarUrl">;
  className?: string;
}) {
  const src = avatarUrlForUser(user);
  const initials =
    `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase() ||
    "?";

  return (
    <Avatar className={cn(className)}>
      <AvatarImage src={src} alt="" />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
