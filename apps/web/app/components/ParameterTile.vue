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
  <UCard
    :ui="{
      root: 'ring-primary/20 divide-primary/20',
      header: 'bg-primary/30',
    }"
  >
    <template #header>
      <h2 class="text-base font-semibold">{{ name }}</h2>
    </template>

    <div class="flex justify-between items-center">
      <p class="flex items-baseline gap-1">
        <span class="text-2xl text-highlighted font-bold">{{ value }}</span>
        <span class="text-sm text-muted">{{ unit }}</span>
      </p>
      <UBadge
        v-if="isOutOfRange"
        color="warning"
        variant="solid"
        label="Out of range"
      />
    </div>

    <template #footer>
      <p v-if="measuredAt" class="text-sm text-muted">{{ formattedDate }}</p>
    </template>
  </UCard>
</template>
