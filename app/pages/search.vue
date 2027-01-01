<script setup lang="ts">
import { searchEntries } from '~/data/search'

const route = useRoute()
const q = ref('')
const results = computed(() => search(searchEntries, q.value))
// The page is prerendered without a query, so read it once the browser takes over.
onMounted(() => {
  watch(() => route.query.q, (v) => { q.value = String(v ?? '') }, { immediate: true })
})
useSeoMeta({ title: 'Search', description: 'Search Flathead County services and departments using everyday words.' })
</script>
<template>
  <div class="band head"><h1>Search</h1><SearchBox label="Search services and departments" :initial="q" /></div>
  <div class="band">
    <p role="status" class="count">
      <template v-if="q">{{ results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${q}”` : `Nothing found for “${q}”` }}</template>
    </p>
    <ul class="plain wide"><li v-for="r in results" :key="r.to"><NuxtLink :to="r.to">{{ r.title }}</NuxtLink><p>{{ r.kind }}. {{ r.text }}</p></li></ul>
    <p v-if="!results.length">Browse <NuxtLink to="/services">all services</NuxtLink> or <NuxtLink to="/departments">departments</NuxtLink>, or call (406) 758-5503.</p>
  </div>
</template>
