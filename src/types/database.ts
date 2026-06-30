export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
      }
      properties: {
        Row: {
          id: string
          organization_id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          organization_id: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          organization_id?: string
          name?: string
          created_at?: string
        }
      }
      outlets: {
        Row: {
          id: string
          property_id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          property_id: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          property_id?: string
          name?: string
          created_at?: string
        }
      }
      users: {
        Row: {
          id: string
          organization_id: string
          outlet_id: string | null
          role: string
          pin_hash: string
          created_at: string
        }
        Insert: {
          id?: string
          organization_id: string
          outlet_id?: string | null
          role: string
          pin_hash: string
          created_at?: string
        }
        Update: {
          id?: string
          organization_id?: string
          outlet_id?: string | null
          role?: string
          pin_hash?: string
          created_at?: string
        }
      }
      menu_items: {
        Row: {
          id: string
          outlet_id: string
          name: string
          price: number
          cgst_rate: number
          sgst_rate: number
          
          created_at: string
        }
        Insert: {
          id?: string
          outlet_id: string
          name: string
          price: number
          cgst_rate?: number
          sgst_rate?: number
          
          created_at?: string
        }
        Update: {
          id?: string
          outlet_id?: string
          name?: string
          price?: number
          cgst_rate?: number
          sgst_rate?: number
          
          created_at?: string
        }
      }
      tables: {
        Row: {
          id: string
          outlet_id: string
          table_number: number
          status: string
          updated_at: string
        }
        Insert: {
          id?: string
          outlet_id: string
          table_number: number
          status?: string
          updated_at?: string
        }
        Update: {
          id?: string
          outlet_id?: string
          table_number?: number
          status?: string
          updated_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          table_id: string
          outlet_id: string
          manager_approval_required: boolean
          manager_approved: boolean
          payment_method: string | null
          split_count: number
          created_at: string
          closed_at: string | null
        }
        Insert: {
          id?: string
          table_id: string
          outlet_id: string
          manager_approval_required?: boolean
          manager_approved?: boolean
          payment_method?: string | null
          split_count?: number
          created_at?: string
          closed_at?: string | null
        }
        Update: {
          id?: string
          table_id?: string
          outlet_id?: string
          manager_approval_required?: boolean
          manager_approved?: boolean
          payment_method?: string | null
          split_count?: number
          created_at?: string
          closed_at?: string | null
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          menu_item_id: string
          status: string
          modifiers: Json
          split_group: number
          fired_at: string
          bumped_at: string | null
        }
        Insert: {
          id?: string
          order_id: string
          menu_item_id: string
          status?: string
          modifiers?: Json
          split_group?: number
          fired_at?: string
          bumped_at?: string | null
        }
        Update: {
          id?: string
          order_id?: string
          menu_item_id?: string
          status?: string
          modifiers?: Json
          split_group?: number
          fired_at?: string
          bumped_at?: string | null
        }
      }
      ingredients: {
        Row: {
          id: string
          property_id: string
          name: string
          unit: string
          par_level: number
          price: number
          created_at: string
        }
        Insert: {
          id?: string
          property_id: string
          name: string
          unit: string
          par_level: number
          price: number
          created_at?: string
        }
        Update: {
          id?: string
          property_id?: string
          name?: string
          unit?: string
          par_level?: number
          price?: number
          created_at?: string
        }
      }
      stock_transactions: {
        Row: {
          id: string
          ingredient_id: string
          property_id: string
          transaction_type: string
          quantity: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          ingredient_id: string
          property_id: string
          transaction_type: string
          quantity: number
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          ingredient_id?: string
          property_id?: string
          transaction_type?: string
          quantity?: number
          notes?: string | null
          created_at?: string
        }
      }
      purchase_requests: {
        Row: {
          id: string
          ingredient_id: string
          property_id: string
          requested_qty: number | null
          status: string
          requested_by: string | null
          approved_by: string | null
          request_source: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          ingredient_id: string
          property_id: string
          requested_qty?: number | null
          status?: string
          requested_by?: string | null
          approved_by?: string | null
          request_source?: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          ingredient_id?: string
          property_id?: string
          requested_qty?: number | null
          status?: string
          requested_by?: string | null
          approved_by?: string | null
          request_source?: string
          notes?: string | null
          created_at?: string
        }
      }
      recipe_bom: {
        Row: {
          id: string
          menu_item_id: string
          ingredient_id: string
          quantity_required: number
          created_at: string
        }
        Insert: {
          id?: string
          menu_item_id: string
          ingredient_id: string
          quantity_required: number
          created_at?: string
        }
        Update: {
          id?: string
          menu_item_id?: string
          ingredient_id?: string
          quantity_required?: number
          created_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
