<script setup lang="ts">
useSeoMeta({ title: 'Meetings', description: 'Find Flathead County commissioner agendas, minutes, public notices and board meetings, and where to attend.' })
const b = 'https://flatheadcounty.gov/department-directory/'
const links = [
  ['Commissioners’ Office', 'Agendas and the current schedule', b + 'commissioners-office'],
  ['Commissioners’ minutes', 'What was decided', b + 'commissioners-office/current-minutes'],
  ['Public notices', 'Hearings on budgets, zoning and more', b + 'commissioners-office/public-notices'],
  ['Planning and zoning meetings', 'Planning Board and related committees', b + 'planning-zoning/meeting-information'],
  ['Other county boards', 'Board members, agendas and minutes', b + 'commissioners-office/our_boards'],
]
</script>
<template>
  <div class="band head"><h1>Meetings</h1><p>Three elected commissioners run the county. They meet in public, and their schedule changes every week.</p>
    <a class="btn red" :href="links[0]![2]">Check this week’s agenda</a></div>
  <div class="band detail">
    <div class="prose">
      <h2>Agendas, minutes and notices</h2>
      <ul class="plain"><li v-for="[t, d, u] in links" :key="u"><a :href="u">{{ t }}</a><p>{{ d }}</p></li></ul>
    </div>
    <aside aria-label="Where to go"><h2>Where to go</h2><p>Commissioners’ Chambers<br>Third floor, county courthouse<br>800 South Main, Kalispell</p>
      <h2>Ask a question</h2><p><a class="phone" href="tel:+14067585503">(406) 758-5503</a></p></aside>
  </div>
</template>
