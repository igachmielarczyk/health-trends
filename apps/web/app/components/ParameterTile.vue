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
      <h2 class="text-sm md:text-base font-semibold">{{ name }}</h2>
    </template>

    <div class="flex justify-between items-center gap-2">
      <p class="flex items-baseline gap-2 md:gap-1">
        <span class="text-xl md:text-2xl text-highlighted font-bold">{{
          value
        }}</span>
        <span class="text-sm text-muted">{{ unit }}</span>
      </p>
      <div v-if="isOutOfRange" class="md:hidden flex items-center">
        <UIcon
          name="i-lucide-circle-exclamation-point"
          class="size-5 text-warning"
        />
        <span class="sr-only">Out of range</span>
      </div>

      <UBadge
        v-if="isOutOfRange"
        class="hidden md:inline-flex"
        color="warning"
        variant="solid"
        label="Out of range"
      />
    </div>

    <template #footer>
      <p v-if="measuredAt" class="text-xs md:text-sm text-muted">
        {{ formattedDate }}
      </p>
    </template>
  </UCard>
</template>
