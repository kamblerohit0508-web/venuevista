import 'dotenv/config'
import { db } from '../src/db'
import { venues } from '../src/db/schema'

const sampleVenues: (typeof venues.$inferInsert)[] = [
  {
    slug: 'the-garden-pavilion',
    name: 'The Garden Pavilion',
    city: 'Pune',
    area: 'Koregaon Park',
    description: 'An open-air garden venue for intimate weddings and celebrations.',
    eventTypes: ['Wedding', 'Engagement', 'Birthday'],
    capacityMax: 350,
    feeLakh: '1.5',
    pricePerPlate: 1800,
    rating: '4.7',
    amenities: ['Garden', 'Catering', 'Parking'],
    images: ['/venues/the-garden-pavilion.jpg'],
  },
  {
    slug: 'the-heritage-palace',
    name: 'The Heritage Palace',
    city: 'Hyderabad',
    area: 'Banjara Hills',
    description: 'A grand palace-style property for large weddings and corporate events.',
    eventTypes: ['Wedding', 'Corporate', 'Engagement'],
    capacityMax: 700,
    feeLakh: '5.5',
    pricePerPlate: 2400,
    rating: '4.9',
    amenities: ['Banquet halls', 'Catering', 'Valet parking'],
    images: ['/venues/the-heritage-palace.jpg'],
  },
  {
    slug: 'the-glasshouse',
    name: 'The Glasshouse',
    city: 'Bengaluru',
    area: 'Indiranagar',
    description: 'A bright contemporary space suited to parties and team offsites.',
    eventTypes: ['Corporate', 'Birthday', 'Private party'],
    capacityMax: 250,
    feeLakh: '1.2',
    pricePerPlate: 1500,
    rating: '4.6',
    amenities: ['Indoor venue', 'Catering', 'Sound system'],
    images: ['/venues/the-glasshouse.jpg'],
  },
  {
    slug: 'the-royal-terrace',
    name: 'The Royal Terrace',
    city: 'Mumbai',
    area: 'Bandra West',
    description: 'A rooftop terrace with city views for receptions and social events.',
    eventTypes: ['Wedding', 'Corporate', 'Private party'],
    capacityMax: 500,
    feeLakh: '4.2',
    pricePerPlate: 2600,
    rating: '4.8',
    amenities: ['Rooftop', 'Catering', 'Valet parking'],
    images: ['/venues/the-royal-terrace.jpg'],
  },
  {
    slug: 'the-urban-loft',
    name: 'The Urban Loft',
    city: 'Delhi',
    area: 'Hauz Khas',
    description: 'A compact loft for birthdays, private parties and small gatherings.',
    eventTypes: ['Birthday', 'Private party', 'Corporate'],
    capacityMax: 150,
    feeLakh: '0.9',
    pricePerPlate: 1200,
    rating: '4.5',
    amenities: ['Indoor venue', 'Sound system', 'Catering'],
    images: ['/venues/the-urban-loft.jpg'],
  },
  {
    slug: 'the-grand-courtyard',
    name: 'The Grand Courtyard',
    city: 'Delhi',
    area: 'Connaught Place',
    description: 'A versatile courtyard venue for weddings and large corporate functions.',
    eventTypes: ['Wedding', 'Corporate', 'Engagement', 'Birthday'],
    capacityMax: 1000,
    feeLakh: '6',
    pricePerPlate: 2200,
    rating: '4.8',
    amenities: ['Courtyard', 'Banquet halls', 'Parking'],
    images: ['/venues/the-grand-courtyard.jpg'],
  },
]

async function main() {
  for (const venue of sampleVenues) {
    await db
      .insert(venues)
      .values(venue)
      .onConflictDoUpdate({
        target: venues.slug,
        set: {
          name: venue.name,
          city: venue.city,
          area: venue.area,
          description: venue.description,
          eventTypes: venue.eventTypes,
          capacityMax: venue.capacityMax,
          feeLakh: venue.feeLakh,
          pricePerPlate: venue.pricePerPlate,
          rating: venue.rating,
          amenities: venue.amenities,
          images: venue.images,
        },
      })
  }
  console.log(`Seeded ${sampleVenues.length} venues.`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
