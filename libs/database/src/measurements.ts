import { eq, desc } from 'drizzle-orm'
import { db } from './client'
import { measurements, parameters } from './schema'

export async function getLatestMeasurements() {
  return await db
    .selectDistinctOn([measurements.parameterId], {
      parameterId: measurements.parameterId,
      name: parameters.name,
      value: measurements.value,
      min: parameters.min,
      max: parameters.max,
      unit: parameters.unit,
      measuredAt: measurements.measuredAt,
    })
    .from(measurements)
    .innerJoin(parameters, eq(parameters.id, measurements.parameterId))
    .orderBy(measurements.parameterId, desc(measurements.measuredAt))
}
