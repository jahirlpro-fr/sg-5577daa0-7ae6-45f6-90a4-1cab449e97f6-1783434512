/* eslint-disable @typescript-eslint/no-empty-object-type */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      combos: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          nom: string
          prix_min: number | null
          slug: string
          tenue_femme_id: string | null
          tenue_homme_id: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          nom: string
          prix_min?: number | null
          slug: string
          tenue_femme_id?: string | null
          tenue_homme_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          nom?: string
          prix_min?: number | null
          slug?: string
          tenue_femme_id?: string | null
          tenue_homme_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "combos_tenue_femme_id_fkey"
            columns: ["tenue_femme_id"]
            isOneToOne: false
            referencedRelation: "tenues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "combos_tenue_homme_id_fkey"
            columns: ["tenue_homme_id"]
            isOneToOne: false
            referencedRelation: "tenues"
            referencedColumns: ["id"]
          },
        ]
      }
      demandes_contact: {
        Row: {
          created_at: string | null
          date_creation: string | null
          date_evenement_souhaitee: string | null
          email: string
          id: string
          message: string
          nom: string
          statut_lu: boolean | null
          sujet: string
          telephone: string | null
          tenue_ou_service_reference: string | null
          ville: string | null
        }
        Insert: {
          created_at?: string | null
          date_creation?: string | null
          date_evenement_souhaitee?: string | null
          email: string
          id?: string
          message: string
          nom: string
          statut_lu?: boolean | null
          sujet: string
          telephone?: string | null
          tenue_ou_service_reference?: string | null
          ville?: string | null
        }
        Update: {
          created_at?: string | null
          date_creation?: string | null
          date_evenement_souhaitee?: string | null
          email?: string
          id?: string
          message?: string
          nom?: string
          statut_lu?: boolean | null
          sujet?: string
          telephone?: string | null
          tenue_ou_service_reference?: string | null
          ville?: string | null
        }
        Relationships: []
      }
      photos_tenues: {
        Row: {
          created_at: string | null
          id: string
          ordre_affichage: number | null
          tenue_id: string | null
          url_storage: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          ordre_affichage?: number | null
          tenue_id?: string | null
          url_storage: string
        }
        Update: {
          created_at?: string | null
          id?: string
          ordre_affichage?: number | null
          tenue_id?: string | null
          url_storage?: string
        }
        Relationships: [
          {
            foreignKeyName: "photos_tenues_tenue_id_fkey"
            columns: ["tenue_id"]
            isOneToOne: false
            referencedRelation: "tenues"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      services: {
        Row: {
          created_at: string | null
          description_courte: string | null
          description_longue: string | null
          id: string
          image_url: string | null
          nom: string
          slug: string
        }
        Insert: {
          created_at?: string | null
          description_courte?: string | null
          description_longue?: string | null
          id?: string
          image_url?: string | null
          nom: string
          slug: string
        }
        Update: {
          created_at?: string | null
          description_courte?: string | null
          description_longue?: string | null
          id?: string
          image_url?: string | null
          nom?: string
          slug?: string
        }
        Relationships: []
      }
      temoignages: {
        Row: {
          created_at: string | null
          date_creation: string | null
          id: string
          nom_client: string
          note: number | null
          texte: string
          visible: boolean | null
        }
        Insert: {
          created_at?: string | null
          date_creation?: string | null
          id?: string
          nom_client: string
          note?: number | null
          texte: string
          visible?: boolean | null
        }
        Update: {
          created_at?: string | null
          date_creation?: string | null
          id?: string
          nom_client?: string
          note?: number | null
          texte?: string
          visible?: boolean | null
        }
        Relationships: []
      }
      tenues: {
        Row: {
          categorie: string
          couleur_dominante: string | null
          created_at: string | null
          date_creation: string | null
          description_courte: string | null
          histoire: string | null
          id: string
          nom: string
          prix_max: number | null
          prix_min: number | null
          slug: string
          sous_categorie: string | null
          statut_disponibilite: string | null
        }
        Insert: {
          categorie: string
          couleur_dominante?: string | null
          created_at?: string | null
          date_creation?: string | null
          description_courte?: string | null
          histoire?: string | null
          id?: string
          nom: string
          prix_max?: number | null
          prix_min?: number | null
          slug: string
          sous_categorie?: string | null
          statut_disponibilite?: string | null
        }
        Update: {
          categorie?: string
          couleur_dominante?: string | null
          created_at?: string | null
          date_creation?: string | null
          description_courte?: string | null
          histoire?: string | null
          id?: string
          nom?: string
          prix_max?: number | null
          prix_min?: number | null
          slug?: string
          sous_categorie?: string | null
          statut_disponibilite?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
