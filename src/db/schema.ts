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
  name: text('name').notNull(),
  city: text('city').notNull(),
  area: text('area').notNull(),
  description: text('description').notNull(),
  eventTypes: text('event_types').array().notNull(),
  capacityMax: integer('capacity_max').notNull(),
  feeLakh: numeric('fee_lakh').notNull(),
  pricePerPlate: integer('price_per_plate').notNull(),
  rating: numeric('rating').notNull(),
  amenities: text('amenities').array().default([]),
  images: text('images').array().default([]),
})

export const enquiries = pgTable(
  'enquiries',
  {
    id: serial('id').primaryKey(),
    ref: text('ref').notNull().unique(),
    venueId: integer('venue_id')
      .notNull()
      .references(() => venues.id),
    name: text('name').notNull(),
    email: text('email').notNull(),
    phone: text('phone').notNull(),
    eventType: text('event_type').notNull(),
    eventDate: date('event_date').notNull(),
    guestCount: integer('guest_count').notNull(),
    estimateLakh: numeric('estimate_lakh').notNull(),
    message: text('message'),
    createdAt: timestamp('created_at').defaultNow(),
  },
  (table) => [index('enquiries_created_at_idx').on(table.createdAt)],
)
