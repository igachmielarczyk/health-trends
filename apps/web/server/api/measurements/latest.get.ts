import { getLatestMeasurements } from '@health-trends/database'

export default defineEventHandler(async (event) => {
  await requireUserSession(event)

  return await getLatestMeasurements()
})
