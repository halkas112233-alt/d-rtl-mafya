import * as React from "react";
import { getMemberBySlug, type MemberSlug } from "@/lib/constants/members";
import { cn } from "@/lib/utils/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  memberAccent?: MemberSlug;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, interactive = false, memberAccent, style, ...props }, ref) => {
    const member = memberAccent ? getMemberBySlug(memberAccent) : undefined;

    return (
      <div
        ref={ref}
        style={
          member
            ? {
                ...style,
                borderColor: `${member.hex}55`,
                boxShadow: `inset 0 2px 0 0 ${member.hex}, 0 1px 2px rgba(15, 23, 42, 0.05), 0 4px 12px rgba(15, 23, 42, 0.04)`,
              }
            : style
        }
        className={cn(
          "rounded-2xl border border-border-subtle bg-surface shadow-[var(--shadow-card)]",
          interactive &&
            "transition-colors duration-150 hover:border-border-strong hover:bg-surface-elevated/60",
          className,
        )}
        {...props}
      />
    );
  },
);
Card.displayName = "Card";

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1.5 p-5", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-display text-base font-semibold tracking-tight text-text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-text-secondary", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-5 pb-5", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-t border-border-subtle px-5 py-3.5",
        className,
      )}
      {...props}
    />
  );
}
