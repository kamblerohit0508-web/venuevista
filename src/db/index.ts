import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema'

// A placeholder keeps module import (and validation-only requests) working when
// no database is configured yet; real queries still need DATABASE_URL.
const connectionString =
  process.env.DATABASE_URL ?? 'postgresql://placeholder:placeholder@localhost/placeholder'

const sql = neon(connectionString)

export const db = drizzle(sql, { schema })
