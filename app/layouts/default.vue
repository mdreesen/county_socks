<script setup lang="ts">
const { data: alerts } = await useAsyncData('alerts', () => queryCollection('alerts').where('active', '=', true).all())
const D = 'https://flatheadcounty.gov/department-directory/'
const quick = [[D + 'commissioners-office/public-notices', 'Public notices'], [D + 'human-resources/apply', 'Jobs'], [D + 'commissioners-office/public_information_office', 'News'], ['https://maps.flatheadcounty.gov/', 'Maps'], ['https://apps.flatheadcounty.gov/jailroster', 'Jail roster']] as const
useHead({ noscript: [{ innerHTML: '<style>.burger{display:none!important}#main-nav{display:block!important;position:static!important}.bar{flex-wrap:wrap}.site{position:static!important}.mega{position:static!important;display:block!important}</style>' }] })
</script>

<template>
  <a class="skip" href="#main">Skip to main content</a>
  <!-- <aside class="concept" aria-label="About this concept">Design concept, not a county website. For real business, use <a
      href="https://flatheadcounty.gov/">flatheadcounty.gov</a>.</aside> -->
  <div v-for="a in alerts" :key="a.id" class="alert" role="region" aria-label="County alert">
    <strong>{{ a.title }}</strong> {{ a.body }} <NuxtLink v-if="a.link" :to="a.link">Read more</NuxtLink>
  </div>
  <div class="util">
    <nav aria-label="Quick links"><a v-for="[to, label] in quick" :key="label" :href="to">{{ label }}</a></nav>
  </div>
  <Navbar :quick="quick" />
  <main id="main" tabindex="-1">
    <slot />
  </main>
  <Footer />
</template>
