<script setup lang="ts">
defineProps<{ name: string }>()
const paths: Record<string, string> = {
  tax: 'M4 11 12 4l8 7M6 10v10h12V10M12 11v6M14 12.500h-3a1 1 0 0 0 0 2h2a1 1 0 0 1 0 2h-3',
  car: 'M3 16v-4l2-6h14l2 6v4zM3 12h18M5 16v3M19 16v3M7 14h1M16 14h1',
  trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M11 11v5M13 11v5',
  fire: 'M12 21c-4 0-6-3-6-6 0-4 4-5 4-11 4 2 4 5 4 7 1 0 2-1 2-2 2 2 2 4 2 6 0 3-2 6-6 6z',
  ring: 'M9 20a5.500 5.500 0 1 1 0-11 5.500 5.500 0 0 1 0 11zM13 10a5.500 5.500 0 1 1-1 9M8 9 6.500 6l2-2h2l1 2L10 9',
  vote: 'M4 12h16v8H4zM8 12V4h8v8M10 8l1.500 1.500L14 6.500',
}
</script>
<template><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name]" /></svg></template>
