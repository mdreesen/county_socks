<script setup lang="ts">
const props = defineProps<{ label: string; initial?: string }>()
const q = ref(props.initial ?? '')
watch(() => props.initial, (v) => { q.value = v ?? '' })
const go = () => navigateTo({ path: '/search', query: { q: q.value } })
</script>
<template>
  <form class="search" role="search" action="/search" @submit.prevent="go">
    <label for="q">{{ label }}</label>
    <div><input id="q" v-model="q" name="q" type="search" autocomplete="off" placeholder="Try “couch” or “wedding”"><button>Search</button></div>
  </form>
</template>
