import { eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { db } from '@/db'
import { enquiries, venues } from '@/db/schema'
import { enquirySchema } from '@/lib/enquiry-schema'

const REF_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function makeRef() {
  let suffix = ''
  for (let i = 0; i < 6; i += 1) {
    suffix += REF_CHARS[Math.floor(Math.random() * REF_CHARS.length)]
  }
  return `VV-${suffix}`
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Hidden honeypot: bots that fill it get a success response but no insert.
    if (typeof body?.website === 'string' && body.website.trim() !== '') {
      return NextResponse.json({ ok: true }, { status: 201 })
    }

    const parsed = enquirySchema.safeParse(body)
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors
      const errors: Record<string, string> = {}
      for (const [field, messages] of Object.entries(flattened)) {
        if (messages && messages.length > 0) errors[field] = messages[0]
      }
      return NextResponse.json({ errors }, { status: 422 })
    }

    const { name, email, phone, venueId, eventType, eventDate, guestCount, message } =
      parsed.data

    const [venue] = await db
      .select()
      .from(venues)
      .where(eq(venues.id, venueId))
      .limit(1)

    if (!venue) {
      return NextResponse.json({ error: 'Venue not found' }, { status: 404 })
    }

    const feeLakh = Number(venue.feeLakh ?? 0)
    const pricePerPlate = venue.pricePerPlate ?? 0
    const estimateLakh =
      Math.round((feeLakh + (guestCount * pricePerPlate) / 100000) * 100) / 100

    const [inserted] = await db
      .insert(enquiries)
      .values({
        ref: makeRef(),
        venueId,
        name,
        email,
        phone,
        eventType,
        eventDate,
        guestCount,
        estimateLakh: estimateLakh.toFixed(2),
        message,
      })
      .returning({ ref: enquiries.ref, estimateLakh: enquiries.estimateLakh })

    return NextResponse.json(
      { ref: inserted.ref, estimateLakh: Number(inserted.estimateLakh) },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unexpected error' },
      { status: 500 },
    )
  }
}
