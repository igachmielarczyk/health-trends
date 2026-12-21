import { db, parameters, measurements, users } from './index'
import { Hash } from '@adonisjs/hash'
import { Scrypt } from '@adonisjs/hash/drivers/scrypt'

const DEMO_EMAIL = 'demo@healthtrends.dev'
const DEMO_PASSWORD = 'demo1234'

const hash = new Hash(new Scrypt({}))
const demoPasswordHash = await hash.make(DEMO_PASSWORD)

const MEASUREMENTS_DAYS = 365

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomDecimal(min: number, max: number) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100
}

function daysAgo(days: number) {
  const date = new Date()
  date.setHours(7, 0, 0, 0)
  date.setDate(date.getDate() - days)
  return date
}

function generateMeasurements(
  parameterId: string,
  min: number,
  max: number,
  everyDays: number,
  random: (min: number, max: number) => number,
) {
  const rows = []
  for (let day = 0; day < MEASUREMENTS_DAYS; day += everyDays) {
    rows.push({
      parameterId,
      value: random(min, max),
      measuredAt: daysAgo(day),
    })
  }
  return rows
}

const measurementsRows = [
  ...generateMeasurements('heart_rate', 57, 92, 1, randomInt),
  ...generateMeasurements('steps', 6000, 14000, 1, randomInt),
  ...generateMeasurements('sleep', 400, 530, 1, randomInt),
  ...generateMeasurements('glucose', 72, 102, 180, randomInt),
  ...generateMeasurements('tsh', 0.8, 4.5, 180, randomDecimal),
  ...generateMeasurements('ferritin', 8, 160, 180, randomInt),
]

const usersInserted = await db
  .insert(users)
  .values([{ email: DEMO_EMAIL, passwordHash: demoPasswordHash }])
  .onConflictDoNothing()
  .returning()

console.log(
  usersInserted.length > 0
    ? `Demo user ${DEMO_EMAIL} added`
    : `Demo user ${DEMO_EMAIL} already existed`,
)

await db
  .insert(parameters)
  .values([
    { id: 'heart_rate', name: 'Heart Rate', unit: 'bpm', min: 60, max: 100 },
    { id: 'steps', name: 'Steps', unit: 'steps', min: 7000 },
    { id: 'sleep', name: 'Sleep', unit: 'min', min: 420, max: 540 },
    { id: 'glucose', name: 'Glucose', unit: 'mg/dL', min: 70, max: 99 },
    { id: 'tsh', name: 'TSH', unit: 'mIU/L', min: 0.27, max: 4.2 },
    { id: 'ferritin', name: 'Ferritin', unit: 'ng/mL', min: 15, max: 150 },
  ])
  .onConflictDoNothing()

console.log('Parameters seeded')

const measurementsInserted = await db
  .insert(measurements)
  .values(measurementsRows)
  .onConflictDoNothing()
  .returning()

const measurementsSkipped =
  measurementsRows.length - measurementsInserted.length
console.log(
  `Measurements: ${measurementsInserted.length} added, ${measurementsSkipped} already existed`,
)

await db.$client.end()
