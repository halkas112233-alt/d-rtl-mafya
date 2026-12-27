export const CLUB_MEMBERS = [
  {
    slug: "mert",
    name: "Mert",
    initial: "M",
    colorName: "Yakut Kırmızısı",
    hex: "#EF4444",
    badgeClass: "border-red-500/40 bg-red-500/15 text-red-300",
    dotClass: "bg-red-500",
  },
  {
    slug: "emirhan",
    name: "Emirhan",
    initial: "E",
    colorName: "Kehribar Altını",
    hex: "#F59E0B",
    badgeClass: "border-amber-500/40 bg-amber-500/15 text-amber-300",
    dotClass: "bg-amber-500",
  },
  {
    slug: "mustafa",
    name: "Mustafa",
    initial: "M",
    colorName: "Safir Mavisi",
    hex: "#3B82F6",
    badgeClass: "border-blue-500/40 bg-blue-500/15 text-blue-300",
    dotClass: "bg-blue-500",
  },
  {
    slug: "hamza",
    name: "Hamza",
    initial: "H",
    colorName: "Zümrüt Yeşili",
    hex: "#10B981",
    badgeClass: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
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
