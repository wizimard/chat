import { useForm } from 'vee-validate'

import { toTypedSchema } from '@/shared/lib/validation/zodTypedSchema'
import { registerRequest, type RegisterRequest } from '../api/register'
import { REGISTER_VALIDATION, registerSchema, type RegisterFormValues } from './schema'

export interface UseRegisterFormOptions {
    /** Injected submit handler (DIP) – defaults to the API stub. */
    submit?: (payload: RegisterRequest) => Promise<void>
    onSuccess?: (values: RegisterFormValues) => void
}

export function useRegisterForm({
    submit = registerRequest,
    onSuccess,
}: UseRegisterFormOptions = {}) {
    const { defineField, errors, handleSubmit, isSubmitting } = useForm({
        validationSchema: toTypedSchema(registerSchema),
        initialValues: { email: '', password: '', confirmPassword: '' },
    })

    const [email, emailAttrs] = defineField('email', { validateOnModelUpdate: false })
    const [password, passwordAttrs] = defineField('password', { validateOnModelUpdate: false })
    const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword', {
        validateOnModelUpdate: false,
    })

    const onSubmit = handleSubmit(async (values) => {
        const { email, password } = values
        await submit({ email, password })
        onSuccess?.(values)
    })

    return {
        fields: { email, password, confirmPassword },
        attrs: {
            email: emailAttrs,
            password: passwordAttrs,
            confirmPassword: confirmPasswordAttrs,
        },
        errors,
        isSubmitting,
        limits: REGISTER_VALIDATION,
        onSubmit,
    }
}
