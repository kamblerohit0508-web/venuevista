import { z } from 'zod'

export const EVENT_TYPES = [
  'Wedding',
  'Corporate',
  'Birthday',
  'Engagement',
  'Private party',
] as const

// Single source of truth for enquiry validation, shared by client and server.
export const enquirySchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s+-]/g, ''))
    .pipe(z.string().regex(/^\d{10,15}$/, 'Phone must be 10-15 digits')),
  venueId: z.number().int().positive(),
  eventType: z.enum(EVENT_TYPES),
  eventDate: z.iso.date().refine(
    (value) => value > new Date().toISOString().slice(0, 10),
    'Event date must be in the future',
  ),
  guestCount: z.number().int().min(10).max(1500),
  message: z.string().max(1000).optional(),
})

export type EnquiryInput = z.input<typeof enquirySchema>
export type Enquiry = z.output<typeof enquirySchema>
