// Derived from the initial migration. Refresh from a running local DB with `npm run db:types`.
export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          slug: string;
          title: string;
          summary: string;
          role: string | null;
          year: number | null;
          skills: string[];
          cover_image_url: string | null;
          live_url: string | null;
          repository_url: string | null;
          is_published: boolean;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          summary: string;
          role?: string | null;
          year?: number | null;
          skills?: string[];
          cover_image_url?: string | null;
          live_url?: string | null;
          repository_url?: string | null;
          is_published?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          summary?: string;
          role?: string | null;
          year?: number | null;
          skills?: string[];
          cover_image_url?: string | null;
          live_url?: string | null;
          repository_url?: string | null;
          is_published?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
