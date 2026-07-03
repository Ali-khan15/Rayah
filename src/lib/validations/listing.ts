import { z } from 'zod'

const phoneRegex = /^[\d\s\-\+\(\)]{7,20}$/

export const businessListingSchema = z.object({
  name: z
    .string()
    .min(2, 'Business name is required')
    .max(120, 'Name is too long'),
  category: z.string().min(1, 'Please select a category'),
  description: z
    .string()
    .min(20, 'Description must be at least 20 characters')
    .max(1000, 'Description is too long'),
  tags: z.string().optional(),
  address: z.string().min(5, 'Please enter a valid address'),
  city: z.string().min(2, 'City is required'),
  province: z.string().min(2, 'Province is required'),
  postalCode: z
    .string()
    .regex(/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/, 'Invalid Canadian postal code')
    .optional()
    .or(z.literal('')),
  phone: z
    .string()
    .regex(phoneRegex, 'Invalid phone number')
    .optional()
    .or(z.literal('')),
  whatsapp: z
    .string()
    .regex(/^\d{10,15}$/, 'WhatsApp number must be digits only, 10–15 digits')
    .optional()
    .or(z.literal('')),
  website: z
    .string()
    .url('Please enter a valid URL (include https://)')
    .optional()
    .or(z.literal('')),
  email: z
    .string()
    .email('Invalid email address')
    .optional()
    .or(z.literal('')),
  images: z.array(z.string()).optional(),
  plan: z.enum(['starter', 'standard', 'premium', 'spotlight']),
})

export const niyazListingSchema = z.object({
  name: z.string().min(2, 'Name is required').max(120),
  type: z.enum(['home', 'restaurant', 'catering']),
  description: z.string().min(20).max(1000),
  serviceArea: z.string().min(2, 'Service area is required'),
  phone: z.string().regex(phoneRegex, 'Invalid phone number'),
  whatsapp: z.string().regex(/^\d{10,15}$/).optional().or(z.literal('')),
  email: z.string().email().optional().or(z.literal('')),
  website: z.string().url().optional().or(z.literal('')),
  pickup: z.boolean(),
  delivery: z.boolean(),
  categories: z.string().min(1, 'Please list at least one food item'),
  city: z.string().min(2),
  images: z.array(z.string()).optional(),
  plan: z.enum(['starter', 'standard', 'premium', 'spotlight']),
})

export const centerListingSchema = z.object({
  name: z.string().min(2).max(120),
  type: z.enum(['mosque', 'imambargah', 'center', 'husainiya']),
  description: z.string().min(20).max(1000),
  address: z.string().min(5),
  city: z.string().min(2),
  province: z.string().min(2),
  phone: z.string().regex(phoneRegex).optional().or(z.literal('')),
  website: z.string().url().optional().or(z.literal('')),
  email: z.string().email().optional().or(z.literal('')),
  plan: z.enum(['starter', 'standard', 'premium', 'spotlight']),
})

export type BusinessListingInput = z.infer<typeof businessListingSchema>
export type NiyazListingInput = z.infer<typeof niyazListingSchema>
export type CenterListingInput = z.infer<typeof centerListingSchema>
