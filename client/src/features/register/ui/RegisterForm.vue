<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { ROUTES } from '@/shared/config/routes'
import { useRegisterForm } from '../model/useRegisterForm'
import type { RegisterFormValues } from '../model/schema'

const emit = defineEmits<{ success: [values: RegisterFormValues] }>()

const { t } = useI18n()

const { fields, attrs, errors, isSubmitting, limits, onSubmit } = useRegisterForm({
    onSuccess: (values) => emit('success', values),
})

const { email, password, confirmPassword } = fields

/** Errors are stored as i18n keys – translated reactively, so they follow locale changes. */
const translateError = (key?: string) => (key ? t(key, limits.password) : undefined)
</script>

<template>
    <form class="register-form" novalidate @submit="onSubmit">
        <header class="register-form__header">
            <h1 class="register-form__title">{{ t('features.register.title') }}</h1>
            <p class="register-form__subtitle">{{ t('features.register.subtitle') }}</p>
        </header>

        <UFormField
            :label="t('features.register.fields.email.label')"
            :error="translateError(errors.email)"
            name="email"
            required
        >
            <UInput
                v-model="email"
                v-bind="attrs.email"
                type="email"
                autocomplete="email"
                icon="i-lucide-mail"
                :placeholder="t('features.register.fields.email.placeholder')"
                class="w-full"
            />
        </UFormField>

        <UFormField
            :label="t('features.register.fields.password.label')"
            :error="translateError(errors.password)"
            name="password"
            required
        >
            <UInput
                v-model="password"
                v-bind="attrs.password"
                type="password"
                autocomplete="new-password"
                icon="i-lucide-lock"
                :placeholder="t('features.register.fields.password.placeholder')"
                class="w-full"
            />
        </UFormField>

        <UFormField
            :label="t('features.register.fields.confirmPassword.label')"
            :error="translateError(errors.confirmPassword)"
            name="confirmPassword"
            required
        >
            <UInput
                v-model="confirmPassword"
                v-bind="attrs.confirmPassword"
                type="password"
                autocomplete="new-password"
                icon="i-lucide-lock-keyhole"
                :placeholder="t('features.register.fields.confirmPassword.placeholder')"
                class="w-full"
            />
        </UFormField>

        <UButton
            type="submit"
            block
            size="lg"
            :loading="isSubmitting"
            class="register-form__submit"
        >
            {{ t('features.register.submit') }}
        </UButton>

        <p class="register-form__footer">
            {{ t('features.register.haveAccount') }}
            <ULink :to="ROUTES.login" class="register-form__link">
                {{ t('features.register.loginLink') }}
            </ULink>
        </p>
    </form>
</template>

<style scoped>
.register-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    width: 100%;
}

.register-form__header {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    text-align: center;
}

.register-form__title {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.2;
    color: var(--ui-text-highlighted);
}

.register-form__subtitle {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ui-text-muted);
}

.register-form__submit {
    margin-top: 0.5rem;
}

.register-form__footer {
    margin: 0;
    font-size: 0.875rem;
    text-align: center;
    color: var(--ui-text-muted);
}

.register-form__link {
    font-weight: 500;
    color: var(--ui-primary);
}

.register-form__link:hover {
    text-decoration: underline;
}
</style>
