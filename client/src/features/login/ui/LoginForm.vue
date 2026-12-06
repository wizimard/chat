<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { ROUTES } from '@/shared/config/routes'
import { useLoginForm } from '../model/useLoginForm'
import type { LoginFormValues } from '../model/schema'

const emit = defineEmits<{ success: [values: LoginFormValues] }>()

const { t } = useI18n()

const { fields, attrs, errors, isSubmitting, limits, onSubmit } = useLoginForm({
    onSuccess: (values) => emit('success', values),
})

const { email, password } = fields

/** Errors are stored as i18n keys – translated reactively, so they follow locale changes. */
const translateError = (key?: string) => (key ? t(key, limits.password) : undefined)
</script>

<template>
    <form class="login-form" novalidate @submit="onSubmit">
        <header class="login-form__header">
            <h1 class="login-form__title">{{ t('features.login.title') }}</h1>
            <p class="login-form__subtitle">{{ t('features.login.subtitle') }}</p>
        </header>

        <UFormField
            :label="t('features.login.fields.email.label')"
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
                :placeholder="t('features.login.fields.email.placeholder')"
                class="w-full"
            />
        </UFormField>

        <UFormField
            :label="t('features.login.fields.password.label')"
            :error="translateError(errors.password)"
            name="password"
            required
        >
            <UInput
                v-model="password"
                v-bind="attrs.password"
                type="password"
                autocomplete="current-password"
                icon="i-lucide-lock"
                :placeholder="t('features.login.fields.password.placeholder')"
                class="w-full"
            />
        </UFormField>

        <UButton type="submit" block size="lg" :loading="isSubmitting" class="login-form__submit">
            {{ t('features.login.submit') }}
        </UButton>

        <p class="login-form__footer">
            {{ t('features.login.noAccount') }}
            <ULink :to="ROUTES.register" class="login-form__link">
                {{ t('features.login.registerLink') }}
            </ULink>
        </p>
    </form>
</template>

<style scoped>
.login-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    width: 100%;
}

.login-form__header {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    text-align: center;
}

.login-form__title {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.2;
    color: var(--ui-text-highlighted);
}

.login-form__subtitle {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ui-text-muted);
}

.login-form__submit {
    margin-top: 0.5rem;
}

.login-form__footer {
    margin: 0;
    font-size: 0.875rem;
    text-align: center;
    color: var(--ui-text-muted);
}

.login-form__link {
    font-weight: 500;
    color: var(--ui-primary);
}

.login-form__link:hover {
    text-decoration: underline;
}
</style>
