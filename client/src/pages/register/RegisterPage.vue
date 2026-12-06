<script setup lang="ts">
import { useRouter } from 'vue-router'

import { RegisterForm } from '@/features/register'
import { ROUTES } from '@/shared/config/routes'
import LanguageSwitcher from '@/shared/ui/LanguageSwitcher.vue'

const router = useRouter()

const handleSuccess = () => {
    router.push(ROUTES.login)
}
</script>

<template>
    <main class="register-page">
        <div class="register-page__toolbar">
            <LanguageSwitcher />
        </div>

        <UCard class="register-page__card">
            <RegisterForm @success="handleSuccess" />
        </UCard>
    </main>
</template>

<style scoped>
.register-page {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100dvh;
    padding: 1.5rem 1rem;
    background: var(--ui-bg-muted);
}

.register-page__toolbar {
    position: absolute;
    top: 1rem;
    right: 1rem;
    font-size: 0.875rem;
}

.register-page__card {
    width: 100%;
    max-width: 26rem;
}
</style>
