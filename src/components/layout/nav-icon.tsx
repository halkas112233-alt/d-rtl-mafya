import {
  Gamepad2,
  Home,
  Shield,
  Swords,
  User,
} from "lucide-react";
import type { NavIconKey } from "@/lib/constants/navigation";

export function NavIcon({
  name,
  className,
}: {
  name: NavIconKey;
  className?: string;
}) {
  switch (name) {
    case "home":
      return <Home className={className} aria-hidden="true" />;
    case "gamepad":
      return <Gamepad2 className={className} aria-hidden="true" />;
    case "swords":
      return <Swords className={className} aria-hidden="true" />;
    case "shield":
      return <Shield className={className} aria-hidden="true" />;
    case "user":
      return <User className={className} aria-hidden="true" />;
  }
}
