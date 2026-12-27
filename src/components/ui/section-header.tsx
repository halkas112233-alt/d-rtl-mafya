import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  title,
  description,
  action,
  as = "h2",
  className,
}: SectionHeaderProps) {
  const Heading = as;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="space-y-1">
        <Heading
          className={cn(
            "font-display font-bold tracking-tight text-text-primary",
            as === "h1" ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl",
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p className="max-w-2xl text-sm text-text-secondary">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
