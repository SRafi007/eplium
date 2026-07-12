import type { ServiceType } from '@/lib/supabase/types';
import { submitContactFormAction } from '@/app/actions/contact';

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
    const metadata = getBrowserMetadata();
    // Delegate to the Server Action to insert in Supabase and send email via Resend
    return await submitContactFormAction(formData, metadata);
  } catch (error) {
    console.error('Unexpected error submitting contact form:', error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}

