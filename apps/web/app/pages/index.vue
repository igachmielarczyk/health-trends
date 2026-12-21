<script setup lang="ts">
definePageMeta({ title: 'Dashboard' })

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
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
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
    <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
