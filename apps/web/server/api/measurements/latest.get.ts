import { getLatestMeasurements } from '@health-trends/database'

export default defineEventHandler(async () => {
  return await getLatestMeasurements()
})
