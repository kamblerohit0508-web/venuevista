'use client'

import { useState } from 'react'
import type { EnquiryInput } from '@/lib/enquiry-schema'

export default function Home() {
  const [response, setResponse] = useState('')

  async function submitTestEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const payload: EnquiryInput = {
      name: 'Test User',
      email: 'test@example.com',
      phone: '+91 98765 43210',
      venueId: 1,
      eventType: 'Wedding',
      eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10),
      guestCount: 200,
      message: 'Temporary test enquiry.',
    }

    const res = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    setResponse(JSON.stringify(await res.json(), null, 2))
  }

  return (
    <main>
      <h1>VenueVista</h1>
      <form onSubmit={submitTestEnquiry}>
        <button type="submit">Send test enquiry</button>
      </form>
      <pre>{response}</pre>
    </main>
  )
}
