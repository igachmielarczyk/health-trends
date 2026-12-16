import { db } from './client'
import { parameters } from './schema'

export async function getParameters() {
  return await db.select().from(parameters)
}
