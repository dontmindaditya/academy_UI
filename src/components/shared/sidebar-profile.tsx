"use client";

import { Ellipsis } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn, getInitials } from "@/lib/utils";

export interface SidebarProfileUser {
  name: string;
  email: string;
  image?: string | null;
}

interface SidebarProfileProps {
  user: SidebarProfileUser;
  collapsed?: boolean;
  className?: string;
}

export function SidebarProfile({
  user,
  collapsed = false,
  className,
}: SidebarProfileProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center gap-2.5 rounded-lg p-2.5 text-left transition-colors duration-150",
        collapsed && "justify-center p-2",
        className
      )}
    >
      <Avatar className="size-9 shrink-0 rounded-full border border-border">
        {user.image && <AvatarImage src={user.image} alt={user.name} />}
        <AvatarFallback className="rounded-full bg-muted text-xs font-medium text-foreground">
          {getInitials(user.name || user.email)}
        </AvatarFallback>
      </Avatar>

      {!collapsed && (
        <>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-medium text-foreground">
              {user.name}
            </p>
            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
              {user.email}
            </p>
          </div>

          <Ellipsis
            className="size-4 shrink-0 text-muted-foreground"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </>
      )}
    </div>
  );
}

export default SidebarProfile;
