import { sql } from 'drizzle-orm'
import { connection } from 'next/server'
import { db } from '@/db'

export async function GET() {
  // Keep the health check at request time rather than prerendering a DB query.
  await connection()
  await db.execute(sql`select 1`)
  return Response.json({ ok: true })
}
