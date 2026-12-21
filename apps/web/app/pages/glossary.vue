<script setup lang="ts">
definePageMeta({ title: 'Glossary' })

useSeoMeta({
  description:
    'Plain-language explanations of common health parameters, including TSH, ferritin, glucose, heart rate, sleep and steps, with typical ranges.',
  ogDescription:
    'Plain-language explanations of common health parameters, including TSH, ferritin, glucose, heart rate, sleep and steps, with typical ranges.',
})

interface GlossaryItem {
  name: string
  notes: string[]
}

const glossaryItems: GlossaryItem[] = [
  {
    name: 'TSH (Thyroid-Stimulating Hormone)',
    notes: [
      'A hormone produced by the pituitary gland.',
      'It tells the thyroid to produce its hormones (T4, T3).',
      'Inverse relationship: high TSH usually means an underactive thyroid (hypothyroidism), and low TSH usually means an overactive thyroid (hyperthyroidism).',
      'Typical range: about 0.3–4 mIU/L.',
    ],
  },
  {
    name: 'Ferritin',
    notes: [
      'A protein that stores iron in the body.',
      'It reflects your iron stores, not the current iron level in the blood.',
      'It also rises during inflammation, so a normal result can hide a deficiency.',
      'Typical range: about 15–150 ng/mL for women, higher for men.',
    ],
  },
  {
    name: 'Glucose (blood sugar)',
    notes: [
      "The main sugar in the blood and the body's main source of energy.",
      'Insulin, a hormone made by the pancreas, regulates it.',
      'It is usually measured fasting, after at least 8 hours without food.',
      'Typical fasting range: about 70–99 mg/dL. Readings of 100–125 mg/dL may suggest prediabetes, and higher values need medical attention.',
    ],
  },
  {
    name: 'Heart Rate',
    notes: [
      'The number of heartbeats per minute (bpm).',
      'Resting heart rate is measured when you are calm and still, for example right after waking up.',
      'Regular exercise usually lowers it, so athletes can have 40–60 bpm.',
      'Typical resting range for adults: about 60–100 bpm.',
    ],
  },
  {
    name: 'Sleep',
    notes: [
      'Total time spent asleep during the night, here in minutes.',
      'Sleep supports recovery, memory, immunity and hormone balance.',
      'Quality matters too, not only duration.',
      'Recommended for adults: about 7–9 hours (420–540 min).',
    ],
  },
  {
    name: 'Steps',
    notes: [
      'The number of steps counted per day, usually by a phone or a smartwatch.',
      'It is a simple measure of daily physical activity.',
      'There is no strict norm. Health benefits are seen from about 7,000–8,000 steps a day, and 10,000 is a popular goal rather than a medical standard.',
    ],
  },
]
</script>

<template>
  <div>
    <UAccordion
      :items="glossaryItems"
      label-key="name"
      class="md:hidden"
      :ui="{
        trigger:
          'text-base data-[state=open]:text-primary-700 data-[state=open]:dark:text-primary-400',
      }"
    >
      <template #body="{ item }">
        <ul class="list-disc pl-5 marker:text-primary">
          <li v-for="note in item.notes" :key="note">{{ note }}</li>
        </ul>
      </template>
    </UAccordion>
    <div class="hidden md:block">
      <dl class="divide-y divide-primary/20">
        <div v-for="item in glossaryItems" :key="item.name" class="py-4">
          <dt
            class="text-xl font-semibold font-heading text-primary-700 dark:text-primary-400 pb-2"
          >
            {{ item.name }}
          </dt>
          <dd>
            <ul class="list-disc pl-5 marker:text-primary">
              <li v-for="note in item.notes" :key="note">{{ note }}</li>
            </ul>
          </dd>
        </div>
      </dl>
    </div>
    <p class="text-sm">Reference ranges may vary between laboratories.</p>
  </div>
</template>
