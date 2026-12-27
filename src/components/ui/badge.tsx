import * as React from "react";
import { getMemberBySlug, type MemberSlug } from "@/lib/constants/members";
import { cn } from "@/lib/utils/cn";

export type BadgeVariant =
  | "default"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "outline"
  | "member";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  memberSlug?: MemberSlug;
}

const variantClasses: Record<Exclude<BadgeVariant, "member">, string> = {
  default: "border-border-subtle bg-surface-elevated text-text-secondary",
  accent: "border-slate-300 bg-slate-900 text-white",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  danger: "border-red-200 bg-red-50 text-red-700",
  outline: "border-border-strong bg-surface text-text-primary",
};

export function Badge({
  className,
  variant = "default",
  memberSlug,
  ...props
}: BadgeProps) {
  const memberClass =
    variant === "member" && memberSlug
      ? getMemberBySlug(memberSlug).badgeClass
      : variant === "member"
        ? variantClasses.default
        : variantClasses[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        memberClass,
        className,
      )}
      {...props}
    />
  );
}
