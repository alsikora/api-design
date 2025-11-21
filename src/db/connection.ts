import { Pool } from 'pg'
import env, { isProd } from '../../env.ts'
import { remember } from '@epic-web/remember'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema.ts'

const createPool = (): Pool => {
  return new Pool({
    connectionString: env.DATABASE_URL,
  })
}

let client: Pool

if (isProd()) {
  client = createPool()
} else {
  client = remember('dbPool', () => createPool())
}

export const db = drizzle({client, schema})