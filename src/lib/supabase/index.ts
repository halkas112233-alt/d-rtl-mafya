// Güvenlik kuralı: admin.ts (service_role/secret key) bu barrel içinden ASLA export edilmez.
export { createSupabaseBrowserClient } from "./client";
export type { ClubRole, Database } from "./database.types";
