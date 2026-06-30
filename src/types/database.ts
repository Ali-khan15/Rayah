export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type UserRole = 'community' | 'business' | 'niyaz' | 'scholar' | 'center' | 'admin'
export type ListingStatus = 'pending' | 'approved' | 'rejected' | 'suspended'
export type ListingType = 'business' | 'niyaz' | 'center' | 'mosque' | 'scholar' | 'event'
export type SubscriptionPlan = 'starter' | 'standard' | 'premium' | 'spotlight'
export type SubscriptionStatus = 'active' | 'past_due' | 'canceled' | 'trialing'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: UserRole
          avatar_url: string | null
          phone: string | null
          city: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          role?: UserRole
          avatar_url?: string | null
          phone?: string | null
          city?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          full_name?: string | null
          role?: UserRole
          avatar_url?: string | null
          phone?: string | null
          city?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      listings: {
        Row: {
          id: string
          owner_id: string
          type: ListingType
          status: ListingStatus
          name: string
          slug: string
          description: string
          category: string | null
          address: string | null
          city: string
          province: string
          postal_code: string | null
          phone: string | null
          whatsapp: string | null
          website: string | null
          email: string | null
          tags: string[]
          images: string[]
          is_verified: boolean
          is_featured: boolean
          plan: SubscriptionPlan
          view_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          type: ListingType
          status?: ListingStatus
          name: string
          slug: string
          description: string
          category?: string | null
          address?: string | null
          city: string
          province?: string
          postal_code?: string | null
          phone?: string | null
          whatsapp?: string | null
          website?: string | null
          email?: string | null
          tags?: string[]
          images?: string[]
          is_verified?: boolean
          is_featured?: boolean
          plan?: SubscriptionPlan
          view_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          status?: ListingStatus
          name?: string
          description?: string
          category?: string | null
          address?: string | null
          city?: string
          province?: string
          postal_code?: string | null
          phone?: string | null
          whatsapp?: string | null
          website?: string | null
          email?: string | null
          tags?: string[]
          images?: string[]
          is_featured?: boolean
          plan?: SubscriptionPlan
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'listings_owner_id_fkey'
            columns: ['owner_id']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          }
        ]
      }
      events: {
        Row: {
          id: string
          listing_id: string | null
          owner_id: string
          title: string
          description: string | null
          type: string
          speaker: string | null
          language: string
          address: string
          city: string
          date: string
          time: string
          is_featured: boolean
          status: ListingStatus
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          listing_id?: string | null
          owner_id: string
          title: string
          description?: string | null
          type?: string
          speaker?: string | null
          language?: string
          address: string
          city?: string
          date: string
          time: string
          is_featured?: boolean
          status?: ListingStatus
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          description?: string | null
          type?: string
          speaker?: string | null
          language?: string
          address?: string
          city?: string
          date?: string
          time?: string
          is_featured?: boolean
          status?: ListingStatus
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          listing_id: string
          plan: SubscriptionPlan
          status: SubscriptionStatus
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          current_period_start: string | null
          current_period_end: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          listing_id: string
          plan: SubscriptionPlan
          status?: SubscriptionStatus
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          current_period_start?: string | null
          current_period_end?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          status?: SubscriptionStatus
          stripe_subscription_id?: string | null
          current_period_start?: string | null
          current_period_end?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      approve_listing: {
        Args: { listing_id: string }
        Returns: undefined
      }
      increment_view_count: {
        Args: { listing_id: string }
        Returns: undefined
      }
    }
    Enums: {
      user_role: UserRole
      listing_status: ListingStatus
      listing_type: ListingType
      subscription_plan: SubscriptionPlan
      subscription_status: SubscriptionStatus
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Profile = Database['public']['Tables']['profiles']['Row']
export type Listing = Database['public']['Tables']['listings']['Row']
export type DBEvent = Database['public']['Tables']['events']['Row']
export type Subscription = Database['public']['Tables']['subscriptions']['Row']
