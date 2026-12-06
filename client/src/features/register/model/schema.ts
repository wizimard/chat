import { z } from 'zod'

/**
 * Validation messages are i18n keys (not translated strings),
 * so errors re-render correctly when the locale changes.
 */
export const REGISTER_VALIDATION = {
    email: { max: 255 },
    password: { min: 8, max: 255 },
} as const

export const registerSchema = z
    .object({
        email: z
            .string({ error: 'features.register.errors.email.required' })
            .trim()
            .min(1, { error: 'features.register.errors.email.required' })
            .max(REGISTER_VALIDATION.email.max, { error: 'features.register.errors.email.max' })
            .pipe(z.email({ error: 'features.register.errors.email.invalid' })),
        password: z
            .string({ error: 'features.register.errors.password.required' })
            .min(1, { error: 'features.register.errors.password.required' })
            .min(REGISTER_VALIDATION.password.min, {
                error: 'features.register.errors.password.min',
            })
            .max(REGISTER_VALIDATION.password.max, {
                error: 'features.register.errors.password.max',
            }),
        confirmPassword: z
            .string({ error: 'features.register.errors.confirmPassword.required' })
            .min(1, { error: 'features.register.errors.confirmPassword.required' }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ['confirmPassword'],
        error: 'features.register.errors.confirmPassword.mismatch',
    })

export type RegisterFormValues = z.infer<typeof registerSchema>
