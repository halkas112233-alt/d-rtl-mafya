"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, LogIn } from "lucide-react";
import { signInWithMember } from "@/actions/auth";
import { Avatar, Button } from "@/components/ui";
import { CLUB_MEMBERS, type MemberSlug } from "@/lib/constants/members";
import { cn } from "@/lib/utils/cn";

export interface LoginFormProps {
  nextPath?: string;
  setupIncomplete?: boolean;
}

export function LoginForm({
  nextPath = "/",
  setupIncomplete = false,
}: LoginFormProps) {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = React.useState<MemberSlug>(
    CLUB_MEMBERS[0].slug,
  );
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(
    setupIncomplete
      ? "Veritabanı bağlantısı veya kulüp kurulumu henüz tamamlanmamış. .env.local ayarlarını kontrol edin."
      : null,
  );
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const passwordInputRef = React.useRef<HTMLInputElement>(null);

  const selectedMember =
    CLUB_MEMBERS.find((member) => member.slug === selectedSlug) ??
    CLUB_MEMBERS[0];

  const handleSelectMember = (slug: MemberSlug) => {
    setSelectedSlug(slug);
    setError(null);
    passwordInputRef.current?.focus();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError("Şifre en az 6 karakter olmalıdır.");
      passwordInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await signInWithMember({
        memberSlug: selectedSlug,
        password,
        next: nextPath,
      });

      if (!result.ok) {
        setError(result.error);
        setIsSubmitting(false);
        return;
      }

      router.replace(result.redirectTo);
      router.refresh();
    } catch {
      setError("Giriş yapılırken beklenmeyen bir hata oluştu. Tekrar deneyin.");
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* 2x2 Üye Seçim Kartları (E-posta gösterilmez) */}
      <div className="space-y-2">
        <p className="text-xs font-semibold tracking-wider text-text-muted uppercase">
          Kim olarak giriş yapıyorsun?
        </p>
        <div
          className="grid grid-cols-2 gap-2.5"
          role="radiogroup"
          aria-label="Kulüp üyesi seçimi"
        >
          {CLUB_MEMBERS.map((member) => {
            const isSelected = member.slug === selectedSlug;
            return (
              <button
                key={member.slug}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectMember(member.slug)}
                style={
                  isSelected
                    ? {
                        borderColor: member.hex,
                        backgroundColor: member.softBgHex,
                        boxShadow: `0 0 0 1px ${member.hex}55`,
                      }
                    : undefined
                }
                className={cn(
                  "flex min-h-14 cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all duration-150 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none",
                  isSelected
                    ? "text-text-primary"
                    : "border-border-subtle bg-canvas text-text-secondary hover:border-border-strong hover:bg-surface-elevated hover:text-text-primary",
                )}
              >
                <Avatar
                  name={member.name}
                  memberSlug={member.slug}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-semibold text-text-primary">
                    {member.name}
                  </p>
                  <p
                    className="truncate text-[11px] font-medium"
                    style={
                      isSelected ? { color: member.textHex } : { color: "#64748B" }
                    }
                  >
                    {isSelected ? "Seçili" : "Seç"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Şifre Alanı */}
      <div className="space-y-1.5">
        <label
          htmlFor="member-password"
          className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-text-secondary"
        >
          <Lock className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
          <span>{selectedMember.name} için şifre</span>
        </label>
        <div className="relative">
          <input
            ref={passwordInputRef}
            id="member-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (error) setError(null);
            }}
            placeholder="Kulüp şifreni gir..."
            disabled={isSubmitting}
            style={{
              borderColor: error ? undefined : `${selectedMember.hex}80`,
              outlineColor: selectedMember.buttonHex,
            }}
            className={cn(
              "min-h-12 w-full rounded-xl border bg-surface pr-12 pl-4 text-sm text-text-primary placeholder:text-text-muted transition-colors focus-visible:ring-2 focus-visible:ring-slate-900/15 focus-visible:outline-none disabled:bg-surface-elevated disabled:opacity-60",
              error ? "border-red-400" : "border-border-strong",
            )}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
            className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center rounded-r-xl text-text-muted transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Hata Mesajı */}
      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-danger"
        >
          {error}
        </div>
      ) : null}

      {/* Giriş Düğmesi */}
      <Button
        type="submit"
        size="lg"
        isLoading={isSubmitting}
        style={{
          backgroundColor: selectedMember.buttonHex,
          borderColor: selectedMember.buttonHex,
        }}
        className="w-full font-semibold text-white shadow-xs hover:opacity-95"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />
        Kulübe Gir
      </Button>

      <p className="text-center text-xs text-text-muted">
        Şifreni unuttuysan grup yöneticisine (Mert) haber ver.
      </p>
    </form>
  );
}
