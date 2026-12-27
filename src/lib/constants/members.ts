export const CLUB_MEMBERS = [
  {
    slug: "mert",
    name: "Mert",
    initial: "M",
    colorName: "Yakut Kırmızısı",
    hex: "#EF4444",
    buttonHex: "#DC2626",
    textHex: "#B91C1C",
    softBgHex: "#FEF2F2",
    badgeClass: "border-red-200 bg-red-50 text-red-700",
    dotClass: "bg-red-500",
  },
  {
    slug: "emirhan",
    name: "Emirhan",
    initial: "E",
    colorName: "Kehribar Altını",
    hex: "#F59E0B",
    buttonHex: "#B45309",
    textHex: "#B45309",
    softBgHex: "#FFFBEB",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    dotClass: "bg-amber-500",
  },
  {
    slug: "mustafa",
    name: "Mustafa",
    initial: "M",
    colorName: "Safir Mavisi",
    hex: "#3B82F6",
    buttonHex: "#2563EB",
    textHex: "#1D4ED8",
    softBgHex: "#EFF6FF",
    badgeClass: "border-blue-200 bg-blue-50 text-blue-700",
    dotClass: "bg-blue-500",
  },
  {
    slug: "hamza",
    name: "Hamza",
    initial: "H",
    colorName: "Zümrüt Yeşili",
    hex: "#10B981",
    buttonHex: "#047857",
    textHex: "#047857",
    softBgHex: "#ECFDF5",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    dotClass: "bg-emerald-500",
  },
] as const;

export type ClubMember = (typeof CLUB_MEMBERS)[number];
export type MemberSlug = ClubMember["slug"];

export const MEMBER_SLUGS = CLUB_MEMBERS.map((m) => m.slug) as [
  MemberSlug,
  ...MemberSlug[],
];

export function getMemberBySlug(slug: MemberSlug): ClubMember {
  const member = CLUB_MEMBERS.find((m) => m.slug === slug);
  if (!member) {
    throw new Error(`Bilinmeyen kulüp üyesi: ${slug}`);
  }
  return member;
}
