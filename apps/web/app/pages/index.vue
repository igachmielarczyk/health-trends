<script setup lang="ts">
definePageMeta({ title: 'Dashboard' })

useSeoMeta({
  description:
    'See your latest health measurements at a glance, from ferritin and TSH to sleep and steps, with out-of-range values highlighted.',
  ogDescription:
    'See your latest health measurements at a glance, from ferritin and TSH to sleep and steps, with out-of-range values highlighted.',
})

const {
  data: latestMeasurements,
  status,
  error,
  refresh,
} = useLazyFetch('/api/measurements/latest')
</script>

<template>
  <div>
    <div
      v-if="status === 'pending'"
      class="grid grid-cols-2 gap-4 lg:grid-cols-3"
    >
      <ParameterTileSkeleton v-for="n in 6" :key="n" />
    </div>
    <UAlert
      v-else-if="error"
      color="error"
      variant="subtle"
      icon="i-lucide-octagon-exclamation-point"
      title="Could not load last measurements"
      description="This is a temporary problem on our side. Your data is safe. Please try again in a moment."
      :actions="[
        {
          label: 'Try again',
          color: 'error',
          variant: 'outline',
          icon: 'i-lucide-refresh-cw',
          onClick: () => refresh(),
        },
      ]"
    />
    <div v-else class="grid grid-cols-2 gap-4 lg:grid-cols-3">
      <ParameterTile
        v-for="latestMeasurement in latestMeasurements"
        :key="latestMeasurement.parameterId"
        :name="latestMeasurement.name"
        :value="latestMeasurement.value"
        :unit="latestMeasurement.unit"
        :measured-at="latestMeasurement.measuredAt"
        :min="latestMeasurement.min"
        :max="latestMeasurement.max"
      />
    </div>
  </div>
</template>
