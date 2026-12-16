<script setup lang="ts">
const {
  data: latestMeasurements,
  status,
  error,
} = await useFetch('/api/measurements/latest')
</script>

<template>
  <div>
    <h1>Dashboard</h1>
    <p v-if="status === 'pending'">Loading</p>
    <p v-else-if="error">Could not load last measurements</p>
    <ParameterTile
      v-for="latestMeasurement in latestMeasurements"
      v-else
      :key="latestMeasurement.parameterId"
      :name="latestMeasurement.name"
      :value="latestMeasurement.value"
      :unit="latestMeasurement.unit"
      :measured-at="latestMeasurement.measuredAt"
      :min="latestMeasurement.min"
      :max="latestMeasurement.max"
    />
  </div>
</template>
