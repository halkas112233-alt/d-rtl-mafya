import { z } from "zod";
import { MEMBER_SLUGS } from "@/lib/constants/members";

export const memberLoginSchema = z.object({
  memberSlug: z.enum(MEMBER_SLUGS, {
    errorMap: () => ({ message: "Lütfen listeden bir kulüp üyesi seçin." }),
  }),
  password: z
    .string()
    .min(6, "Şifre en az 6 karakter olmalıdır.")
    .max(128, "Şifre çok uzun."),
  next: z.string().optional(),
});

export type MemberLoginInput = z.infer<typeof memberLoginSchema>;
