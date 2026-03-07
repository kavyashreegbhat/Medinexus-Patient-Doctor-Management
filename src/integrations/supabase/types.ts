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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          appointment_date: string
          appointment_time: string
          appointment_type: string
          created_at: string
          doctor_name: string
          hospital_id: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          appointment_date: string
          appointment_time: string
          appointment_type: string
          created_at?: string
          doctor_name: string
          hospital_id: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_date?: string
          appointment_time?: string
          appointment_type?: string
          created_at?: string
          doctor_name?: string
          hospital_id?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      beds: {
        Row: {
          bed_id: string
          bed_type: string
          created_at: string
          department: string
          id: string
          patient_name: string | null
          serial_number: string
          staff_user_id: string
          status: string
          updated_at: string
        }
        Insert: {
          bed_id: string
          bed_type: string
          created_at?: string
          department: string
          id?: string
          patient_name?: string | null
          serial_number: string
          staff_user_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          bed_id?: string
          bed_type?: string
          created_at?: string
          department?: string
          id?: string
          patient_name?: string | null
          serial_number?: string
          staff_user_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      medical_history: {
        Row: {
          condition: string
          created_at: string
          diagnosis_date: string
          id: string
          medications: string | null
          notes: string | null
          treatment: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          condition: string
          created_at?: string
          diagnosis_date: string
          id?: string
          medications?: string | null
          notes?: string | null
          treatment?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          condition?: string
          created_at?: string
          diagnosis_date?: string
          id?: string
          medications?: string | null
          notes?: string | null
          treatment?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      medications: {
        Row: {
          created_at: string
          dosage: string
          end_date: string | null
          frequency: string
          id: string
          is_taken: boolean | null
          last_taken_at: string | null
          medication_name: string
          start_date: string
          times: string[]
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          dosage: string
          end_date?: string | null
          frequency: string
          id?: string
          is_taken?: boolean | null
          last_taken_at?: string | null
          medication_name: string
          start_date: string
          times: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          dosage?: string
          end_date?: string | null
          frequency?: string
          id?: string
          is_taken?: boolean | null
          last_taken_at?: string | null
          medication_name?: string
          start_date?: string
          times?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      patient_profiles: {
        Row: {
          address: string | null
          blood_group: string | null
          contact_info: string | null
          created_at: string
          date_of_birth: string | null
          email: string
          emergency_contact_1: string | null
          emergency_contact_2: string | null
          full_name: string
          hospital_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          address?: string | null
          blood_group?: string | null
          contact_info?: string | null
          created_at?: string
          date_of_birth?: string | null
          email: string
          emergency_contact_1?: string | null
          emergency_contact_2?: string | null
          full_name: string
          hospital_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          blood_group?: string | null
          contact_info?: string | null
          created_at?: string
          date_of_birth?: string | null
          email?: string
          emergency_contact_1?: string | null
          emergency_contact_2?: string | null
          full_name?: string
          hospital_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      staff_patients: {
        Row: {
          age: number
          allergies: string | null
          blood_group: string | null
          created_at: string
          department: string
          disease: string
          emergency_contact_1: string
          emergency_contact_2: string
          height: number | null
          id: string
          is_emergency_case: boolean
          notes: string | null
          patient_name: string
          staff_user_id: string
          updated_at: string
          visited_before: boolean
          weight: number | null
        }
        Insert: {
          age: number
          allergies?: string | null
          blood_group?: string | null
          created_at?: string
          department: string
          disease: string
          emergency_contact_1: string
          emergency_contact_2: string
          height?: number | null
          id?: string
          is_emergency_case?: boolean
          notes?: string | null
          patient_name: string
          staff_user_id: string
          updated_at?: string
          visited_before?: boolean
          weight?: number | null
        }
        Update: {
          age?: number
          allergies?: string | null
          blood_group?: string | null
          created_at?: string
          department?: string
          disease?: string
          emergency_contact_1?: string
          emergency_contact_2?: string
          height?: number | null
          id?: string
          is_emergency_case?: boolean
          notes?: string | null
          patient_name?: string
          staff_user_id?: string
          updated_at?: string
          visited_before?: boolean
          weight?: number | null
        }
        Relationships: []
      }
      staff_profiles: {
        Row: {
          address: string | null
          blood_group: string | null
          contact_info: string | null
          created_at: string
          date_of_birth: string | null
          email: string
          full_name: string
          hospital_id: string | null
          hospital_name: string | null
          id: string
          staff_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          address?: string | null
          blood_group?: string | null
          contact_info?: string | null
          created_at?: string
          date_of_birth?: string | null
          email: string
          full_name: string
          hospital_id?: string | null
          hospital_name?: string | null
          id?: string
          staff_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          blood_group?: string | null
          contact_info?: string | null
          created_at?: string
          date_of_birth?: string | null
          email?: string
          full_name?: string
          hospital_id?: string | null
          hospital_name?: string | null
          id?: string
          staff_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      stock: {
        Row: {
          created_at: string
          id: string
          item_name: string
          low_stock_limit: number
          quantity: number
          staff_user_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          item_name: string
          low_stock_limit?: number
          quantity: number
          staff_user_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          item_name?: string
          low_stock_limit?: number
          quantity?: number
          staff_user_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      surgeries: {
        Row: {
          created_at: string
          doctor_name: string
          id: string
          operation_type: string
          patient_age: number | null
          patient_allergies: string | null
          patient_blood_group: string | null
          patient_disease: string | null
          patient_height: number | null
          patient_name: string
          patient_weight: number | null
          post_op_bleeding: boolean | null
          post_op_discharge: boolean | null
          post_op_medications: string | null
          post_op_notes: string | null
          post_op_stable: boolean | null
          post_op_wound_dressing: string | null
          pre_op_fasting: boolean | null
          pre_op_medications: string | null
          pre_op_notes: string | null
          staff_user_id: string
          status: string
          surgery_date: string
          surgery_time: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          doctor_name: string
          id?: string
          operation_type: string
          patient_age?: number | null
          patient_allergies?: string | null
          patient_blood_group?: string | null
          patient_disease?: string | null
          patient_height?: number | null
          patient_name: string
          patient_weight?: number | null
          post_op_bleeding?: boolean | null
          post_op_discharge?: boolean | null
          post_op_medications?: string | null
          post_op_notes?: string | null
          post_op_stable?: boolean | null
          post_op_wound_dressing?: string | null
          pre_op_fasting?: boolean | null
          pre_op_medications?: string | null
          pre_op_notes?: string | null
          staff_user_id: string
          status?: string
          surgery_date: string
          surgery_time: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          doctor_name?: string
          id?: string
          operation_type?: string
          patient_age?: number | null
          patient_allergies?: string | null
          patient_blood_group?: string | null
          patient_disease?: string | null
          patient_height?: number | null
          patient_name?: string
          patient_weight?: number | null
          post_op_bleeding?: boolean | null
          post_op_discharge?: boolean | null
          post_op_medications?: string | null
          post_op_notes?: string | null
          post_op_stable?: boolean | null
          post_op_wound_dressing?: string | null
          pre_op_fasting?: boolean | null
          pre_op_medications?: string | null
          pre_op_notes?: string | null
          staff_user_id?: string
          status?: string
          surgery_date?: string
          surgery_time?: string
          updated_at?: string
        }
        Relationships: []
      }
      symptoms: {
        Row: {
          created_at: string
          description: string
          id: string
          symptom_date: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description: string
          id?: string
          symptom_date: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          symptom_date?: string
          updated_at?: string
          user_id?: string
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
