import { getParameters } from '@health-trends/database'

export default defineEventHandler(async () => {
  return await getParameters()
})
