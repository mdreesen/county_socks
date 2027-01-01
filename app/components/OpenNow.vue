<script setup lang="ts">
// Worked out in the browser, so a prerendered page never shows a stale status.
const now = ref<Day | null>(null)
let timer: ReturnType<typeof setInterval>
onMounted(() => { now.value = countyNow(); timer = setInterval(() => { now.value = countyNow() }, 60000) })
onUnmounted(() => clearInterval(timer))
const due = computed(() => now.value && nextTaxDue(now.value))
</script>
<template>
  <section class="band today" aria-labelledby="open">
    <div>
      <h2 id="open">Who’s open right now</h2>
      <ul class="board">
        <li v-for="p in places" :key="p.name">
          <div><strong>{{ p.name }}</strong><span>{{ p.hours }}</span></div>
          <span v-if="now" class="state" :class="{ on: status(p, now).open }">{{ status(p, now).text }}</span>
          <a :href="tel(p.phone)" :aria-label="`Call ${p.name}, ${p.phone}`">{{ p.phone }}</a>
        </li>
      </ul>
    </div>
    <div class="due">
      <h2>Next property tax date</h2>
      <template v-if="due">
        <p class="big">{{ due.days === 0 ? 'Today' : due.days }}<span v-if="due.days">{{ due.days === 1 ? 'day' : 'days' }} left</span></p>
        <p>{{ due.half }} half is due {{ due.date }}.<template v-if="due.moved"> The usual date falls on a weekend or holiday, so you get until the next business day.</template></p>
      </template>
      <p v-else>Payments are due November 30 and May 31.</p>
      <NuxtLink class="btn" to="/services/pay-property-tax">How to pay</NuxtLink>
    </div>
  </section>
</template>
