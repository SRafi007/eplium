import { supabase } from '@/lib/supabase/client';
import type { ContactMessageInsert, ServiceType } from '@/lib/supabase/types';

// Form validation types
export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  serviceType?: ServiceType;
  message: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface SubmitResult {
  success: boolean;
  data?: unknown;
  error?: string;
  validationErrors?: ValidationError[];
}

/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number (optional, basic validation)
 */
export function validatePhone(phone: string): boolean {
  if (!phone || phone.trim() === '') return true; // Phone is optional
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

/**
 * Validate contact form data
 */
export function validateContactForm(data: ContactFormData): ValidationError[] {
  const errors: ValidationError[] = [];

  // Name validation
  if (!data.name || data.name.trim().length < 2) {
    errors.push({
      field: 'name',
      message: 'Name must be at least 2 characters long',
    });
  }

  // Email validation
  if (!data.email || !validateEmail(data.email)) {
    errors.push({
      field: 'email',
      message: 'Please enter a valid email address',
    });
  }

  // Phone validation (if provided)
  if (data.phone && !validatePhone(data.phone)) {
    errors.push({
      field: 'phone',
      message: 'Please enter a valid phone number',
    });
  }

  // Message validation
  if (!data.message || data.message.trim().length < 10) {
    errors.push({
      field: 'message',
      message: 'Message must be at least 10 characters long',
    });
  }

  if (data.message && data.message.length > 5000) {
    errors.push({
      field: 'message',
      message: 'Message must not exceed 5000 characters',
    });
  }

  return errors;
}

/**
 * Get browser metadata for tracking
 */
function getBrowserMetadata(): Record<string, string> {
  if (typeof window === 'undefined') return {};

  return {
    userAgent: navigator.userAgent,
    language: navigator.language,
    referrer: document.referrer || 'direct',
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Submit contact form message to Supabase
 */
export async function submitContactMessage(
  formData: ContactFormData
): Promise<SubmitResult> {
  try {
    // Validate form data
    const validationErrors = validateContactForm(formData);
    if (validationErrors.length > 0) {
      return {
        success: false,
        validationErrors,
        error: 'Please fix the validation errors',
      };
    }

    // Prepare data for insertion
    const insertData: ContactMessageInsert = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      company: formData.company?.trim() || null,
      phone: formData.phone?.trim() || null,
      service_type: formData.serviceType || null,
      message: formData.message.trim(),
      metadata: getBrowserMetadata(),
    };

    // Insert into Supabase
    console.log('Attempting to insert data:', insertData);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('contact_messages')
      .insert(insertData)
      .select();

    console.log('Supabase response - data:', data);
    console.log('Supabase response - error:', error);

    if (error) {
      console.error('Supabase error:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      console.error('Error details:', error.details);
      console.error('Error hint:', error.hint);
      return {
        success: false,
        error: error.message || 'Failed to submit message. Please try again later.',
      };
    }

    if (!data || data.length === 0) {
      console.error('No data returned from insert');
      return {
        success: false,
        error: 'Message was not saved. Please try again.',
      };
    }

    return {
      success: true,
      data: data[0],
    };
  } catch (error) {
    console.error('Unexpected error submitting contact form:', error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}

/**
 * Get all contact messages (for admin use - requires authentication)
 */
export async function getContactMessages() {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching messages:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Unexpected error fetching messages:', error);
    return { success: false, error: 'Failed to fetch messages' };
  }
}

/**
 * Update message status (for admin use - requires authentication)
 */
export async function updateMessageStatus(
  messageId: string,
  status: 'new' | 'read' | 'replied' | 'archived'
) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('contact_messages')
      .update({ status })
      .eq('id', messageId)
      .select()
      .single();

    if (error) {
      console.error('Error updating message status:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Unexpected error updating message status:', error);
    return { success: false, error: 'Failed to update message status' };
  }
}

/**
 * Delete message (for admin use - requires authentication)
 */
export async function deleteMessage(messageId: string) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from('contact_messages')
      .delete()
      .eq('id', messageId);

    if (error) {
      console.error('Error deleting message:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Unexpected error deleting message:', error);
    return { success: false, error: 'Failed to delete message' };
  }
}
