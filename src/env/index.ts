import { config } from 'dotenv'
import { z } from 'zod'

if (process.env.NODE_ENV === 'test') {
  config({ path: '.env.test' })
} else {
  config()
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('production'),
  NEXT_PUBLIC_STAGING: z.boolean(),
  NEXT_PUBLIC_BACKEND_URL_INTERNAL: z.string(),
  NEXT_PUBLIC_MERCADO_PAGO_KEY: z.string(),
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
  _env.error.format()
  console.log('❌ Invalid environment variables! ❌', _env?.error?.issues)
  throw new Error('Invalid environment variables!')
}

export const env = _env.data
