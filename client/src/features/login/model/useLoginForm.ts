import { useForm } from 'vee-validate'

import { toTypedSchema } from '@/shared/lib/validation/zodTypedSchema'
import { loginRequest } from '../api/login'
import { LOGIN_VALIDATION, loginSchema, type LoginFormValues } from './schema'

export interface UseLoginFormOptions {
    /** Injected submit handler (DIP) – defaults to the API stub. */
    submit?: (values: LoginFormValues) => Promise<void>
    onSuccess?: (values: LoginFormValues) => void
}

export function useLoginForm({ submit = loginRequest, onSuccess }: UseLoginFormOptions = {}) {
    const { defineField, errors, handleSubmit, isSubmitting } = useForm({
        validationSchema: toTypedSchema(loginSchema),
        initialValues: { email: '', password: '' },
    })

    const [email, emailAttrs] = defineField('email', { validateOnModelUpdate: false })
    const [password, passwordAttrs] = defineField('password', { validateOnModelUpdate: false })

    const onSubmit = handleSubmit(async (values) => {
        await submit(values)
        onSuccess?.(values)
    })

    return {
        fields: { email, password },
        attrs: { email: emailAttrs, password: passwordAttrs },
        errors,
        isSubmitting,
        limits: LOGIN_VALIDATION,
        onSubmit,
    }
}
