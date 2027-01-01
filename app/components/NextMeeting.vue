<script setup lang="ts">
const { data } = await useAsyncData('events', () => queryCollection('events').order('start', 'ASC').all())
const now = ref('')
onMounted(() => { now.value = stamp(countyNow()) })
// Past events drop off by themselves, even if nobody rebuilds the site.
const next = computed(() => (data.value ?? []).filter((e) => e.start >= now.value).slice(0, 2))
</script>
<template>
  <section class="band next" aria-labelledby="next">
    <h2 id="next">Coming up</h2>
    <ul v-if="next.length"><li v-for="e in next" :key="e.start">
      <p class="when">{{ eventDate(e.start).day }}, {{ eventDate(e.start).time }}</p>
      <a :href="e.url">{{ e.title }}</a><p>{{ e.note }}</p>
    </li></ul>
    <p v-else>No events are listed here yet. Check the county calendar.</p>
    <a class="btn white" href="https://flatheadcounty.gov/county-calendar">Full calendar</a>
  </section>
</template>
