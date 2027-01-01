<script setup lang="ts">
const { data } = await useAsyncData('departments', () => queryCollection('departments').order('name', 'ASC').all())
const f = ref('')
const shown = computed(() => (data.value ?? []).filter((d) => `${d.name} ${d.does}`.toLowerCase().includes(f.value.trim().toLowerCase())))
useSeoMeta({ title: 'Departments', description: 'Phone numbers, addresses and hours for Flathead County departments, with a plain description of what each one does.' })
</script>
<template>
  <div class="band head"><h1>Departments</h1><p>Every listing says what the office does, so you can call the right one the first time.</p>
    <div class="search"><label for="f">Filter departments</label><div><input id="f" v-model="f" type="search" placeholder="Try “passports”"></div></div></div>
  <div class="band">
    <p role="status" class="count">{{ shown.length }} {{ shown.length === 1 ? 'department' : 'departments' }}</p>
    <ul class="deps">
      <li v-for="d in shown" :id="d.slug" :key="d.slug">
        <div><h2><a :href="d.url">{{ d.name }}</a></h2><p>{{ d.does }}</p></div>
        <div><a class="phone" :href="tel(d.phone)">{{ d.phone }}</a><p v-if="d.address">{{ d.address }}</p><p v-if="d.hours">{{ d.hours }}</p></div>
      </li>
    </ul>
    <p>The <a href="https://flatheadcounty.gov/department-directory">county directory</a> also lists divisions inside these offices.</p>
  </div>
</template>
