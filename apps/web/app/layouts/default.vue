<script setup lang="ts">
const route = useRoute()

useHead({
  title: () => route.meta.title,
  titleTemplate: (t) => (t ? `${t} · Health Trends` : 'Health Trends'),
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
