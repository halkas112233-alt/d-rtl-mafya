import type { MemberSlug } from "@/lib/constants/members";

export type ClubRole = "owner" | "member";

export interface Database {
  public: {
    Tables: {
      allowed_members: {
        Row: {
          email: string;
          member_slug: MemberSlug;
          display_name: string;
          accent_color: string;
          role: ClubRole;
          is_claimed: boolean;
          created_at: string;
        };
        Insert: {
          email: string;
          member_slug: MemberSlug;
          display_name: string;
          accent_color: string;
          role?: ClubRole;
          is_claimed?: boolean;
          created_at?: string;
        };
        Update: {
          email?: string;
          member_slug?: MemberSlug;
          display_name?: string;
          accent_color?: string;
          role?: ClubRole;
          is_claimed?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          member_slug: MemberSlug;
          display_name: string;
          nickname: string | null;
          avatar_url: string | null;
          accent_color: string;
          role: ClubRole;
          bio: string | null;
          active_title: string | null;
          last_seen_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          member_slug: MemberSlug;
          display_name: string;
          nickname?: string | null;
          avatar_url?: string | null;
          accent_color: string;
          role?: ClubRole;
          bio?: string | null;
          active_title?: string | null;
          last_seen_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          member_slug?: MemberSlug;
          display_name?: string;
          nickname?: string | null;
          avatar_url?: string | null;
          accent_color?: string;
          role?: ClubRole;
          bio?: string | null;
          active_title?: string | null;
          last_seen_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      club_announcements: {
        Row: {
          id: string;
          author_id: string;
          title: string;
          body: string;
          event_at: string | null;
          is_pinned: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author_id: string;
          title: string;
          body: string;
          event_at?: string | null;
          is_pinned?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          author_id?: string;
          title?: string;
          body?: string;
          event_at?: string | null;
          is_pinned?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "club_announcements_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      activity_logs: {
        Row: {
          id: string;
          actor_id: string | null;
          module: string;
          action_type: string;
          summary_text: string;
          target_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          actor_id?: string | null;
          module: string;
          action_type: string;
          summary_text: string;
          target_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          actor_id?: string | null;
          module?: string;
          action_type?: string;
          summary_text?: string;
          target_id?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "activity_logs_actor_id_fkey";
            columns: ["actor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_club_member: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      is_club_owner: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: {
      club_role: ClubRole;
    };
    CompositeTypes: Record<string, never>;
  };
}
