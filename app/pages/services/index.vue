<script setup lang="ts">
const { data } = await useAsyncData('services', () => queryCollection('services').order('title', 'ASC').select('title', 'path', 'summary', 'topic').all())
const order = ['Property and taxes', 'Vehicles', 'Trash and recycling', 'Land and building', 'Records and licenses', 'Voting', 'Health and family', 'Animals']
const groups = computed(() => [...new Set([...order, ...(data.value ?? []).map((s) => s.topic)])]
  .map((topic) => ({ topic, items: (data.value ?? []).filter((s) => s.topic === topic) })).filter((g) => g.items.length))
useSeoMeta({ title: 'Services', description: 'Pay property tax, renew vehicle tabs, get a burn permit and find other Flathead County services by topic.' })
</script>
<template>
  <div class="band head"><h1>Services</h1><p>Pick a topic, or search for what you need.</p><SearchBox label="Search services" /></div>
  <div class="band groups">
    <section v-for="g in groups" :key="g.topic">
      <h2>{{ g.topic }}</h2>
      <ul><li v-for="s in g.items" :key="s.path"><NuxtLink :to="s.path">{{ s.title }}</NuxtLink><p>{{ s.summary }}</p></li></ul>
    </section>
  </div>
</template>
