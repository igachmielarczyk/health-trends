<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

function backToHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout>
    <h1 v-if="error.status === 404">Page not found</h1>
    <h1 v-else>Something went wrong</h1>
    <p>{{ error.status }}</p>
    <button @click="backToHome">Back to Home Page</button>
  </NuxtLayout>
</template>
