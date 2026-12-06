import type { LoginFormValues } from '../model/schema'

export type LoginRequest = LoginFormValues

/**
 * Stub for the login request. Replace with a real HTTP call when the API is ready.
 */
export async function loginRequest(payload: LoginRequest): Promise<void> {
    console.info('[login] submit stub', { email: payload.email })
    await new Promise((resolve) => setTimeout(resolve, 500))
}
