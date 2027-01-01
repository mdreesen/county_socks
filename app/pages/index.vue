<script setup lang="ts">
const { data: top } = await useAsyncData('top', () => queryCollection('services').where('top', 'IS NOT NULL').order('top', 'ASC').limit(6).select('title', 'path', 'hint').all())
const { data: news } = await useAsyncData('news', () => queryCollection('news').order('date', 'DESC').all())
const { data: deps } = await useAsyncData('deps', () => queryCollection('departments').order('name', 'ASC').select('name', 'slug', 'group').all())
const icons = ['tax', 'car', 'trash', 'fire', 'ring', 'vote']
const groups = ['Safety and justice', 'Health and family', 'Land and roads', 'Records and money']
const short = (d: string) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric' }).format(new Date(d))
useSeoMeta({ title: 'Home', description: 'A design concept for a faster, clearer Flathead County website.' })
const others = [
  ['Your property’s value', 'Montana Department of Revenue'],
  ['Driver licenses', 'Montana Motor Vehicle Division'],
  ['City streets, water and permits', 'Kalispell, Whitefish or Columbia Falls city hall'],
]
</script>
<template>
  <section class="hero">
    <div class="panel">
      <h1>Flathead County, at your service</h1>
      <p>Pay a bill, get a permit or find the right office.</p>
      <SearchBox label="What do you need?" />
    </div>
    <HeroPicture />
  </section>
  <section class="quick" aria-label="Common tasks">
    <ul>
      <li v-for="(s, i) in top" :key="s.path">
        <NuxtLink :to="s.path">
          <QuickIcon :name="icons[i]!" /><strong>{{ s.title }}</strong><span>{{ s.hint }}</span>
        </NuxtLink>
        </li>
      </ul>
  </section>
  <OpenNow />
  <NextMeeting />
  <section class="band split">
    <div><h2>County news</h2>
      <ul class="plain"><li v-for="n in news" :key="n.title"><small>{{ n.label ?? short(n.date) }}</small><a :href="n.url">{{ n.title }}</a><p>{{ n.text }}</p></li></ul></div>
    <div><h2>Not handled by the county</h2>
      <dl class="others"><div v-for="[what, who] in others" :key="what"><dt>{{ what }}</dt><dd>{{ who }}</dd></div></dl></div>
  </section>
  <section class="band offices" aria-labelledby="offices">
    <h2 id="offices">Find an office</h2>
    <div><section v-for="g in groups" :key="g"><h3>{{ g }}</h3>
      <ul><li v-for="d in (deps ?? []).filter((x) => x.group === g)" :key="d.slug"><NuxtLink :to="`/departments#${d.slug}`">{{ d.name }}</NuxtLink></li></ul></section></div>
  </section>
</template>
