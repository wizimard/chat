import type { RegisterFormValues } from '../model/schema'

export type RegisterRequest = Omit<RegisterFormValues, 'confirmPassword'>

/**
 * Stub for the register request. Replace with a real HTTP call when the API is ready.
 */
export async function registerRequest(payload: RegisterRequest): Promise<void> {
    console.info('[register] submit stub', { email: payload.email })
    await new Promise((resolve) => setTimeout(resolve, 500))
}
