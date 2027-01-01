<script setup lang="ts">useSeoMeta({ title: 'Contact', description: 'Common phone numbers for Flathead County offices, and help finding the right one to call.' })</script>
<template>
  <div class="band head"><h1>Contact</h1><p>In an emergency, call <a href="tel:911">911</a>.</p></div>
  <div class="band detail">
    <div class="prose">
      <h2>Not sure who to call?</h2>
      <p>Search for your task. Each service page lists the office that handles it and a direct number.</p>
      <SearchBox label="Search services and departments" />
      <p>Still stuck? Call the Commissioners’ Office at <a href="tel:+14067585503">(406) 758-5503</a>.</p>
    </div>
    <aside aria-label="Common numbers"><h2>Common numbers</h2>
      <dl><div v-for="p in places" :key="p.name"><dt>{{ p.name }}</dt><dd><a :href="tel(p.phone)">{{ p.phone }}</a></dd></div>
        <div><dt>Sheriff, non-emergency</dt><dd><a href="tel:+14067585585">(406) 758-5585</a></dd></div></dl></aside>
  </div>
</template>
