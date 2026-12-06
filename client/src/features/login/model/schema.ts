import { z } from 'zod'

/**
 * Validation messages are i18n keys (not translated strings),
 * so errors re-render correctly when the locale changes.
 */
export const LOGIN_VALIDATION = {
    email: { max: 255 },
    password: { min: 8, max: 255 },
} as const

export const loginSchema = z.object({
    email: z
        .string({ error: 'features.login.errors.email.required' })
        .trim()
        .min(1, { error: 'features.login.errors.email.required' })
        .max(LOGIN_VALIDATION.email.max, { error: 'features.login.errors.email.max' })
        .pipe(z.email({ error: 'features.login.errors.email.invalid' })),
    password: z
        .string({ error: 'features.login.errors.password.required' })
        .min(1, { error: 'features.login.errors.password.required' })
        .min(LOGIN_VALIDATION.password.min, { error: 'features.login.errors.password.min' })
        .max(LOGIN_VALIDATION.password.max, { error: 'features.login.errors.password.max' }),
})

export type LoginFormValues = z.infer<typeof loginSchema>
