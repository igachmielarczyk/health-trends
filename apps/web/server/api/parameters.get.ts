import { db, parameters } from '@health-trends/database'

export default defineEventHandler(async () => {
  return await db.select().from(parameters)
})
