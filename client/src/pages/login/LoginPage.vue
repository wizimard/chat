<script setup lang="ts">
import { useRouter } from 'vue-router'

import { LoginForm } from '@/features/login'
import { ROUTES } from '@/shared/config/routes'
import LanguageSwitcher from '@/shared/ui/LanguageSwitcher.vue'

const router = useRouter()

const handleSuccess = () => {
    router.push(ROUTES.main)
}
</script>

<template>
    <main class="login-page">
        <div class="login-page__toolbar">
            <LanguageSwitcher />
        </div>

        <UCard class="login-page__card">
            <LoginForm @success="handleSuccess" />
        </UCard>
    </main>
</template>

<style scoped>
.login-page {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100dvh;
    padding: 1.5rem 1rem;
    background: var(--ui-bg-muted);
}

.login-page__toolbar {
    position: absolute;
    top: 1rem;
    right: 1rem;
    font-size: 0.875rem;
}

.login-page__card {
    width: 100%;
    max-width: 26rem;
}
</style>
