<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { SUPPORTED_LOCALES, isSupportedLocale, setLocale } from '@/shared/locale'

const { t, locale } = useI18n()

const current = computed({
    get: () => locale.value,
    set: (value: string) => {
        if (isSupportedLocale(value)) setLocale(value)
    },
})
</script>

<template>
    <label class="language-switcher">
        {{ t('language.label') }}:
        <select v-model="current">
            <option v-for="code in SUPPORTED_LOCALES" :key="code" :value="code">
                {{ t(`language.${code}`) }}
            </option>
        </select>
    </label>
</template>

<style scoped>
.language-switcher {
    display: inline-flex;
    gap: 0.5rem;
    align-items: center;
}
</style>
