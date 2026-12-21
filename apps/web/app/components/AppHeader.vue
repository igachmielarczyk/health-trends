<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
  { label: 'Dashboard', to: '/', icon: 'i-lucide-monitor-activity' },
  { label: 'Glossary', to: '/glossary', icon: 'i-lucide-table-dictionary' },
]
</script>

<template>
  <header class="flex justify-between items-center pt-4">
    <NuxtLink
      to="/"
      class="text-xs md:text-sm font-bold uppercase tracking-wide"
    >
      Health Trends
    </NuxtLink>
    <UNavigationMenu :items="items" />
  </header>
</template>
