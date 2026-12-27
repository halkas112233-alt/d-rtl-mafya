export type NavIconKey = "home" | "gamepad" | "swords" | "shield" | "user";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  description: string;
  icon: NavIconKey;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: "merkez",
    label: "Merkez",
    href: "/",
    description: "Kulüp özeti ve canlı akış",
    icon: "home",
  },
  {
    id: "oyunlar",
    label: "Oyunlar",
    href: "/oyunlar",
    description: "Kader Çarkı ve Mini Oyun Salonu",
    icon: "gamepad",
  },
  {
    id: "arena",
    label: "Arena",
    href: "/arena",
    description: "İddia Masası ve Sicil & Mahkeme",
    icon: "swords",
  },
  {
    id: "kulup",
    label: "Kulüp",
    href: "/kulup",
    description: "İtiraf, Meme, Arşiv ve AI Hakem",
    icon: "shield",
  },
  {
    id: "profil",
    label: "Profil",
    href: "/profil",
    description: "Liderlik, Gizli Görevler ve Ödüller",
    icon: "user",
  },
] as const;

export function getNavItemByPath(pathname: string): NavItem {
  if (pathname === "/") return NAV_ITEMS[0];
  return (
    NAV_ITEMS.find(
      (item) => item.href !== "/" && pathname.startsWith(item.href),
    ) ?? NAV_ITEMS[0]
  );
}
