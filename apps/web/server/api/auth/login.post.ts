import { loginSchema } from '#shared/schemas/auth'
import { getUserByEmail } from '@health-trends/database'

export default defineEventHandler(async (event) => {
  const { email, password } = await readValidatedBody(event, loginSchema.parse)

  const user = await getUserByEmail(email)

  if (!user || !(await verifyPassword(user.passwordHash, password))) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password',
    })
  }

  await setUserSession(event, { user: { id: user.id, email: user.email } })

  return { ok: true }
})
