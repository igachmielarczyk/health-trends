<template>
  <UCard
    :ui="{
      root: 'ring-primary/20 divide-primary/20',
      header: 'bg-primary/30',
    }"
  >
    <template #header>
      <USkeleton class="h-4 md:h-5 w-32" />
    </template>

    <div class="flex items-baseline gap-1">
      <USkeleton class="h-9 md:h-10 w-24" />
      <USkeleton class="h-4 w-16" />
    </div>

    <template #footer>
      <USkeleton class="h-3 md:h-4 w-32" />
    </template>
  </UCard>
</template>
