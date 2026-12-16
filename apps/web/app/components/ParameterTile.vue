<script setup lang="ts">
const { value, min, max, measuredAt } = defineProps<{
  name: string
  value: number
  unit: string
  measuredAt?: string
  min?: number | null
  max?: number | null
}>()

const isOutOfRange = computed(
  () =>
    (min !== undefined && min !== null && value < min) ||
    (max !== undefined && max !== null && value > max),
)

const parameterFormatter = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const formattedDate = computed(() =>
  measuredAt ? parameterFormatter.format(new Date(measuredAt)) : '',
)
</script>

<template>
  <article>
    <h3>{{ name }}</h3>
    <p>{{ value }} {{ unit }}</p>
    <p v-if="isOutOfRange">Out of range</p>
    <p v-if="measuredAt">{{ formattedDate }}</p>
  </article>
</template>
