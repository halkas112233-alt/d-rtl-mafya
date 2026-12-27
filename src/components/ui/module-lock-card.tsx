import * as React from "react";
import { Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

export interface ModuleLockCardProps {
  title: string;
  description: string;
  phase: string;
  icon?: React.ReactNode;
  className?: string;
}

export function ModuleLockCard({
  title,
  description,
  phase,
  icon,
  className,
}: ModuleLockCardProps) {
  return (
    <Card className={cn("relative flex h-full flex-col justify-between overflow-hidden", className)}>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-text-secondary">
            {icon ?? <Lock className="h-5 w-5" aria-hidden="true" />}
          </div>
          <Badge variant="default" className="font-mono tabular-nums">
            <Lock className="h-3 w-3" aria-hidden="true" />
            {phase}
          </Badge>
        </div>
        <CardTitle className="mt-3">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <p className="text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
        <p className="text-xs font-medium text-text-muted">
          Bu modül <span className="font-mono text-text-secondary">{phase}</span> kapsamında açılacaktır.
        </p>
      </CardContent>
    </Card>
  );
}
