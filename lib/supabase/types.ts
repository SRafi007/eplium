// Database Types for Supabase

export type MessageStatus = 'new' | 'read' | 'replied' | 'archived';

export type ServiceType =
  | 'AI Products'
  | 'Custom Development'
  | 'VR/AR Solutions'
  | 'Mobile Apps'
  | 'Web Development'
  | 'Digital Marketing'
  | 'Branding'
  | 'Consulting'
  | 'Other';

export interface ContactMessage {
  id: string;
  created_at: string;
  updated_at?: string;
  name: string;
  email: string;
  company?: string | null;
  phone?: string | null;
  service_type?: ServiceType | null;
  message: string;
  status: MessageStatus;
  metadata?: Record<string, any>;
}

export interface ContactMessageInsert {
  name: string;
  email: string;
  company?: string | null;
  phone?: string | null;
  service_type?: ServiceType | null;
  message: string;
  metadata?: Record<string, string>;
}

export interface ContactMessageUpdate {
  name?: string;
  email?: string;
  company?: string | null;
  phone?: string | null;
  service_type?: ServiceType | null;
  message?: string;
  status?: MessageStatus;
  metadata?: Record<string, string>;
}

// Database schema type
export interface Database {
  public: {
    Tables: {
      contact_messages: {
        Row: ContactMessage;
        Insert: ContactMessageInsert;
        Update: ContactMessageUpdate;
      };
    };
    Views: {
      unread_contact_messages: {
        Row: ContactMessage;
      };
    };
  };
}
