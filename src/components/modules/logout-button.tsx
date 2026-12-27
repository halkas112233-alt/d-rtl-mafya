"use client";

import { useTransition } from "react";
import { LogOut } from "lucide-react";
import { signOutAction } from "@/actions/auth";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui";
import { cn } from "@/lib/utils/cn";

export interface LogoutButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  label?: string;
  iconOnly?: boolean;
}

export function LogoutButton({
  variant = "ghost",
  size = "sm",
  className,
  label = "Çıkış Yap",
  iconOnly = false,
}: LogoutButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleSignOut = () => {
    startTransition(() => {
      void signOutAction();
    });
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={iconOnly ? "icon" : size}
      isLoading={isPending}
      onClick={handleSignOut}
      aria-label={label}
      title={label}
      className={cn(className)}
    >
      <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
      {iconOnly ? null : <span>{label}</span>}
    </Button>
  );
}
