import * as React from "react";
import { getMemberBySlug, type MemberSlug } from "@/lib/constants/members";
import { cn } from "@/lib/utils/cn";

export type AvatarSize = "sm" | "md" | "lg";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  src?: string | null;
  memberSlug?: MemberSlug;
  size?: AvatarSize;
  status?: "online" | "offline";
}

const sizeClasses: Record<AvatarSize, { root: string; text: string; dot: string }> = {
  sm: { root: "h-9 w-9", text: "text-xs", dot: "h-2.5 w-2.5" },
  md: { root: "h-11 w-11", text: "text-sm", dot: "h-3 w-3" },
  lg: { root: "h-14 w-14", text: "text-lg", dot: "h-3.5 w-3.5" },
};

export function Avatar({
  name,
  src,
  memberSlug,
  size = "md",
  status,
  className,
  style,
  ...props
}: AvatarProps) {
  const member = memberSlug ? getMemberBySlug(memberSlug) : undefined;
  const initial = member?.initial ?? (name.trim().charAt(0).toUpperCase() || "?");
  const ringColor = member?.hex ?? "#CBD5E1";
  const textColor = member?.textHex ?? "#0F172A";
  const bgColor = member?.softBgHex ?? "#EEF1F5";
  const sz = sizeClasses[size];

  return (
    <div
      className={cn("relative inline-flex shrink-0", className)}
      {...props}
    >
      <div
        style={{
          ...style,
          borderColor: ringColor,
          backgroundColor: bgColor,
          color: textColor,
        }}
        className={cn(
          "flex items-center justify-center overflow-hidden rounded-full border-2 font-display font-bold",
          sz.root,
          sz.text,
        )}
        aria-label={name}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span>{initial}</span>
        )}
      </div>

      {status ? (
        <span
          aria-label={status === "online" ? "Çevrimiçi" : "Çevrimdışı"}
          className={cn(
            "absolute right-0 bottom-0 rounded-full border-2 border-surface",
            sz.dot,
            status === "online" ? "bg-emerald-500" : "bg-slate-400",
          )}
        />
      ) : null}
    </div>
  );
}
