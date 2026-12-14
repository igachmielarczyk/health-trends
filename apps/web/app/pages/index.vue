<script setup lang="ts">
const restingHeartRate = ref(72)

const MIN_HEART_RATE = 50
const MAX_HEART_RATE = 110

function simulateHeartRate() {
  restingHeartRate.value =
    Math.floor(Math.random() * (MAX_HEART_RATE - MIN_HEART_RATE + 1)) +
    MIN_HEART_RATE
}

const parameters = [
  {
    id: 1,
    name: 'Steps',
    value: 8432,
    unit: 'steps',
    measuredAt: '2026-12-06',
  },
  {
    id: 2,
    name: 'TSH',
    value: 2.1,
    unit: 'mIU/L',
    measuredAt: '2026-11-20',
    min: 0.3,
    max: 4,
  },
]
</script>

<template>
  <div>
    <h1>Dashboard</h1>
    <button @click="simulateHeartRate">Check Heart Rate</button>

    <ParameterTile
      name="Resting heart rate"
      :value="restingHeartRate"
      unit="bpm"
      :min="60"
      :max="100"
    />
    <ParameterTile
      v-for="parameter in parameters"
      :key="parameter.id"
      :name="parameter.name"
      :value="parameter.value"
      :unit="parameter.unit"
      :measured-at="parameter.measuredAt"
      :min="parameter.min"
      :max="parameter.max"
    />
  </div>
</template>
