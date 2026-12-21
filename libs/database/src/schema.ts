import {
  pgTable,
  numeric,
  uuid,
  varchar,
  timestamp,
  uniqueIndex,
  text,
} from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const parameters = pgTable('parameters', {
  id: varchar('id').primaryKey(),
  name: varchar('name').notNull(),
  unit: varchar('unit').notNull(),
  min: numeric('min', { mode: 'number' }),
  max: numeric('max', { mode: 'number' }),
})

export const measurements = pgTable(
  'measurements',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    parameterId: varchar('parameter_id')
      .notNull()
      .references(() => parameters.id),
    value: numeric('value', { mode: 'number' }).notNull(),
    measuredAt: timestamp('measured_at', {
      withTimezone: true,
    }).notNull(),
  },
  (t) => [
    uniqueIndex('measurements_parameter_time_idx').on(
      t.parameterId,
      t.measuredAt,
    ),
  ],
)
