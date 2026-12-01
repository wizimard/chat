<script setup lang="ts">
import { ref, shallowRef } from 'vue'

const date = shallowRef(new Date())

const data = ref({
    counter: { value: 0 },
})

setInterval(() => {
    date.value = new Date()
    const { counter } = data.value
    counter.value++
}, 1000)
</script>

<template>
    <span style="font-size: 20px"
        >current time:
        {{
            `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`
        }}</span
    >
    <br />
    <span style="font-size: 20px">counter: {{ data.counter.value }}</span>
</template>

<style scoped></style>
