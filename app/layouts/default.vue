<script setup lang="ts">
const { data: alerts } = await useAsyncData('alerts', () => queryCollection('alerts').where('active', '=', true).all())
const D = 'https://flatheadcounty.gov/department-directory/'
const quick = [[D + 'commissioners-office/public-notices', 'Public notices'], [D + 'human-resources/apply', 'Jobs'], [D + 'commissioners-office/public_information_office', 'News'], ['https://maps.flatheadcounty.gov/', 'Maps'], ['https://apps.flatheadcounty.gov/jailroster', 'Jail roster']] as const
const nav = [['/services', 'Services'], ['/departments', 'Departments'], ['/meetings', 'Meetings'], ['/contact', 'Contact']] as const
</script>

<template>
  <a class="skip" href="#main">Skip to main content</a>
  <aside class="concept" aria-label="About this concept">Design concept, not a county website. For real business, use <a href="https://flatheadcounty.gov/">flatheadcounty.gov</a>.</aside>
  <div v-for="a in alerts" :key="a.id" class="alert" role="region" aria-label="County alert">
    <strong>{{ a.title }}</strong> {{ a.body }} <NuxtLink v-if="a.link" :to="a.link">Read more</NuxtLink>
  </div>
  <div class="util">
    <nav aria-label="Quick links"><a v-for="[to, label] in quick" :key="label" :href="to">{{ label }}</a></nav>
  </div>
  <header class="top">
    <NuxtLink to="/" class="brand"><img src="/icon.svg" alt="" width="44" height="44"><span>Flathead County <small>Montana</small></span></NuxtLink>
    <nav aria-label="Main">
      <NuxtLink v-for="[to, label] in nav" :key="to" :to="to">{{ label }}</NuxtLink>
      <NuxtLink to="/search" class="find">Search</NuxtLink>
    </nav>
  </header>
  <main id="main" tabindex="-1"><slot /></main>
  <footer class="band foot">
    <div>
      <h2>Flathead County</h2>
      <p>800 South Main<br>Kalispell, MT 59901</p>
      <p>Commissioners’ Office<br><a href="tel:+14067585503">(406) 758-5503</a></p>
    </div>
    <div>
      <h2>Urgent</h2>
      <p>Emergency: <a href="tel:911">911</a></p>
      <p>Sheriff, non-emergency<br><a href="tel:+14067585585">(406) 758-5585</a></p>
    </div>
    <div>
      <h2>Find your way</h2>
      <ul><li v-for="[to, label] in nav" :key="to"><NuxtLink :to="to">{{ label }}</NuxtLink></li></ul>
    </div>
    <p class="fine">This is an independent design proposal. Details came from public county pages and need the county’s review before any launch.</p>
  </footer>
</template>
