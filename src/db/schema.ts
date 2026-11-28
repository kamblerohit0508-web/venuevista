import {
  date,
  index,
  integer,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

export const venues = pgTable('venues', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name'),
  city: text('city'),
  area: text('area'),
  description: text('description'),
  eventTypes: text('event_types').array().notNull(),
  capacityMax: integer('capacity_max'),
  feeLakh: numeric('fee_lakh'),
  pricePerPlate: integer('price_per_plate'),
  rating: numeric('rating'),
  amenities: text('amenities').array(),
  images: text('images').array(),
})

export const enquiries = pgTable(
  'enquiries',
  {
    id: serial('id').primaryKey(),
    ref: text('ref').notNull().unique(),
    venueId: integer('venue_id')
      .notNull()
      .references(() => venues.id),
    name: text('name'),
    email: text('email'),
    phone: text('phone'),
    eventType: text('event_type'),
    eventDate: date('event_date'),
    guestCount: integer('guest_count'),
    estimateLakh: numeric('estimate_lakh'),
    message: text('message'),
    createdAt: timestamp('created_at').defaultNow(),
  },
  (table) => [index('enquiries_created_at_idx').on(table.createdAt)],
)
