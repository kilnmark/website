<script setup lang="ts">
// The mark: a potter's chop (rounded square) around a kiln door, with the
// check a piece earns by surviving the firing.
withDefaults(defineProps<{ title?: string }>(), { title: undefined })
</script>

<template>
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="title ? 'img' : undefined"
    :aria-hidden="title ? undefined : 'true'"
  >
    <title v-if="title">{{ title }}</title>
    <rect x="2.5" y="2.5" width="27" height="27" rx="7" />
    <path d="M9.5 24V15.5a6.5 6.5 0 0 1 13 0V24" />
    <path d="M7 24h18" />
    <path d="m12.75 18.75 2.25 2.25 4.25-4.75" />
  </svg>
</template>
