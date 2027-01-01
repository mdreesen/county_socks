<script setup lang="ts">
import { services } from '~/data/services'
import { departments } from '~/data/departments'

const path = `/services/${useRoute().params.slug}`
const s = services.find((x) => x.path === path)
if (!s) throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
const d = departments.find((x) => x.slug === s.department)
useSeoMeta({ title: s.title, description: s.summary })
</script>
<template>
  <article v-if="s">
    <div class="band head">
      <nav aria-label="Breadcrumb"><NuxtLink to="/services">Services</NuxtLink> / {{ s.topic }}</nav>
      <h1>{{ s.title }}</h1><p>{{ s.summary }}</p>
      <a class="btn red" :href="s.action.url">{{ s.action.label }}</a>
    </div>
    <div class="band detail">
      <div class="prose" v-html="s.body" />
      <aside aria-label="At a glance">
        <h2>At a glance</h2>
        <dl><div v-for="f in s.facts" :key="f.label"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div></dl>
        <template v-if="d"><h2>Get help</h2><p>{{ d.name }}<br><a class="phone" :href="tel(d.phone)">{{ d.phone }}</a></p></template>
        <p class="src">Source: <a :href="s.source">the county’s page</a>. Gathered January 2027 and not yet confirmed by the county.</p>
      </aside>
    </div>
  </article>
</template>
