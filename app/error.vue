<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number } }>()
const missing = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => missing.value ? 'Page not found' : 'Error' })
</script>
<template>
  <NuxtLayout><div class="band head">
    <h1>{{ missing ? 'We can’t find that page' : 'Something went wrong' }}</h1>
    <p>{{ missing ? 'It may have moved. Search for what you need.' : 'Try again in a minute, or call (406) 758-5503.' }}</p>
    <SearchBox label="Search services and departments" />
  </div></NuxtLayout>
</template>
