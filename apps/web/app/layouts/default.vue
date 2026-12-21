<script setup lang="ts">
const route = useRoute()

const formatTitle = (t?: string) =>
  t ? `${t} · Health Trends` : 'Health Trends'

useHead({
  title: () => route.meta.title,
  titleTemplate: formatTitle,
})

useSeoMeta({
  ogSiteName: 'Health Trends',
  ogTitle: () => formatTitle(route.meta.title),
  ogType: 'website',
  twitterCard: 'summary',
})
</script>

<template>
  <UContainer>
    <AppHeader />
    <main class="py-8">
      <h1 class="uppercase tracking-wide pb-8">{{ route.meta.title }}</h1>
      <slot />
    </main>
  </UContainer>
</template>
