<script setup lang="ts">
defineProps<{ quick: readonly (readonly [string, string])[] }>()

const { data: services } = await useAsyncData('nav-services', () => queryCollection('services').order('title', 'ASC').select('title', 'path', 'topic').all())
const { data: departments } = await useAsyncData('nav-departments', () => queryCollection('departments').order('name', 'ASC').select('name', 'slug', 'group').all())

// Topics are paired up so the 14 services fill four even columns.
const serviceColumns = [
  ['Taxes and vehicles', ['Property and taxes', 'Vehicles']],
  ['Home and land', ['Trash and recycling', 'Land and building']],
  ['Records and voting', ['Records and licenses', 'Voting']],
  ['Family and pets', ['Health and family', 'Animals']],
] as const
const menus = computed(() => [
  {
    id: 'services', label: 'Services', to: '/services', all: 'All services',
    groups: serviceColumns.map(([title, topics]) => ({
      title, links: (services.value ?? []).filter((s) => (topics as readonly string[]).includes(s.topic)).map((s) => ({ to: s.path, label: s.title })),
    })),
  },
  {
    id: 'departments', label: 'Departments', to: '/departments', all: 'All departments',
    groups: ['Safety and justice', 'Health and family', 'Land and roads', 'Records and money'].map((title) => ({
      title, links: (departments.value ?? []).filter((d) => d.group === title).map((d) => ({ to: `/departments#${d.slug}`, label: d.name })),
    })),
  },
])

const route = useRoute()
const root = ref<HTMLElement>()
const toggle = ref<HTMLButtonElement>()
const mobileOpen = ref(false)
const section = ref('') // which of Services or Departments is expanded
const top = ref(0) // where the phone menu starts, so it can fill the rest of the screen

function close() { mobileOpen.value = false; section.value = '' }
function toggleMobile() {
  if (mobileOpen.value) return close()
  top.value = Math.round(root.value!.getBoundingClientRect().bottom)
  mobileOpen.value = true
}
const toggleSection = (id: string) => { section.value = section.value === id ? '' : id }

function onEscape() {
  // Put focus back on the button that opened what just closed.
  const opener = section.value ? root.value?.querySelector<HTMLElement>(`[aria-controls="menu-${section.value}"]`) : mobileOpen.value ? toggle.value : null
  if (section.value) section.value = ''
  else close()
  opener?.focus()
}
function onFocusOut(e: FocusEvent) {
  if (e.relatedTarget && !root.value?.contains(e.relatedTarget as Node)) close()
}
const onPointer = (e: PointerEvent) => { if (!root.value?.contains(e.target as Node)) close() }

watch(() => route.fullPath, close)
useHead({ bodyAttrs: { class: computed(() => mobileOpen.value ? 'menu-open' : '') } })

let wide: MediaQueryList
onMounted(() => {
  document.addEventListener('pointerdown', onPointer)
  wide = matchMedia('(min-width: 900px)')
  wide.addEventListener('change', close)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointer)
  wide?.removeEventListener('change', close)
})
</script>

<template>
  <header ref="root" class="site" :style="{ '--menu-top': `${top}px` }" @keydown.esc="onEscape" @focusout="onFocusOut">
    <div class="bar">
      <NuxtLink to="/" class="brand" @click="close">
        <baseImage source="/assets/logo.webp" alt="" width="44" height="44" />
        <span>Flathead County
          <small>Montana</small>
        </span>
      </NuxtLink>
      <NuxtLink to="/search" class="find" @click="close">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" aria-hidden="true">
          <circle cx="10.500" cy="10.500" r="6.500" />
          <path d="m15.500 15.500 5 5" />
        </svg>
        <span>Search</span>
      </NuxtLink>
      <button ref="toggle" type="button" class="burger" :aria-expanded="mobileOpen" aria-controls="main-nav"
        @click="toggleMobile">
        <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2.200"
          stroke-linecap="round" aria-hidden="true">
          <path :d="mobileOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'" />
        </svg>
        <span>Menu</span>
      </button>
      <nav id="main-nav" aria-label="Main" :class="{ open: mobileOpen }">
        <ul class="links">
          <li v-for="m in menus" :key="m.id">
            <button type="button" :class="{ here: route.path.startsWith(m.to) }" :aria-expanded="section === m.id"
              :aria-controls="`menu-${m.id}`" @click="toggleSection(m.id)">
              {{ m.label }}
              <svg viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m1.500 1.500 4.500 4.500 4.500-4.500" />
              </svg>
            </button>
            <div v-show="section === m.id" :id="`menu-${m.id}`" class="mega">
              <NuxtLink :to="m.to" class="all" @click="close">{{ m.all }}</NuxtLink>
              <div class="cols">
                <div v-for="g in m.groups" :key="g.title">
                  <p :id="`${m.id}-${g.title.replace(/\W+/g, '-')}`">{{ g.title }}</p>
                  <ul :aria-labelledby="`${m.id}-${g.title.replace(/\W+/g, '-')}`">
                    <li v-for="l in g.links" :key="l.to">
                      <NuxtLink :to="l.to" @click="close">{{ l.label }}</NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </li>
          <li>
            <NuxtLink to="/meetings" @click="close">Meetings</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact" @click="close">Contact</NuxtLink>
          </li>
        </ul>
        <div class="extra">
          <p id="quick-links">Quick links</p>
          <ul aria-labelledby="quick-links">
            <li v-for="[to, label] in quick" :key="label"><a :href="to">{{ label }}</a></li>
          </ul>
        </div>
      </nav>
    </div>
  </header>
</template>

<style>
.site {
  position: sticky;
  top: 0;
  z-index: 20;
  background: #fff;
  border-bottom: 1px solid var(--rule)
}

.bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px max(5vw, 18px, calc((100vw - 1200px)/2))
}

.site .brand {
  margin-right: auto
}

.site ul {
  list-style: none;
  margin: 0;
  padding: 0
}

.find,
.burger {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  min-width: 48px;
  color: var(--ink);
  font: 650 17px/1 'Public Sans Variable', sans-serif;
  text-decoration: none
}

.burger svg,
.find svg,
.site .brand img {
  flex: none
}

.site a,
.site button {
  -webkit-tap-highlight-color: #0b465622
}

.burger {
  border: 0;
  background: none;
  padding: 0;
  cursor: pointer
}

/* Read aloud by screen readers, not shown */
.burger span {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%)
}

.links button {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  background: none;
  color: var(--ink);
  font: 600 17px/1.2 'Public Sans Variable', sans-serif;
  cursor: pointer
}

.links button svg {
  flex: none
}

.links button[aria-expanded=true] svg {
  transform: rotate(180deg)
}

.links>li>a {
  display: flex;
  align-items: center;
  color: var(--ink);
  font-weight: 600;
  text-decoration: none
}

.mega p,
.extra p {
  margin: 0;
  font: 700 17px/1.3 var(--display);
  color: var(--cherry)
}

.mega a {
  color: var(--ink);
  text-decoration: none
}

.mega a:hover,
.links>li>a:hover,
.links button:hover,
.find:hover {
  text-decoration: underline
}

.mega .all {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 700;
  color: var(--link);
  text-decoration: underline
}

@media(min-width:900px) {

  .burger,
  .extra {
    display: none
  }

  .find {
    order: 3;
    margin-left: 12px;
    padding: 0 4px
  }

  .links {
    display: flex;
    gap: 4px
  }

  .links>li>a,
  .links button {
    min-height: 48px;
    padding: 0 12px
  }

  .links button.here,
  .links>li>a.router-link-active {
    box-shadow: inset 0 -3px var(--cherry)
  }

  .links button[aria-expanded=true] {
    background: #eef3f3
  }

  .mega {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    background: #fff;
    border-top: 1px solid var(--rule);
    border-bottom: 5px solid var(--cherry);
    box-shadow: 0 18px 30px #072f3b2e;
    padding: 18px max(5vw, 18px, calc((100vw - 1200px)/2)) 28px;
    max-height: calc(100dvh - 90px);
    overflow-y: auto
  }

  .cols {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px 36px;
    margin-top: 8px
  }

  .cols p {
    padding-bottom: 8px;
    border-bottom: 1px solid var(--rule);
    margin-bottom: 6px
  }

  .mega li a {
    display: block;
    padding: 7px 0;
    line-height: 1.35
  }
}

@media(max-width:899.98px) {
  .util {
    display: none
  }

  .find span {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%)
  }

  #main-nav {
    display: none
  }

  #main-nav.open {
    display: block;
    position: fixed;
    inset: var(--menu-top, 69px) 0 0;
    background: #fff;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 4px max(5vw, 18px) calc(28px + env(safe-area-inset-bottom, 0px))
  }

  .links>li {
    border-bottom: 1px solid var(--rule)
  }

  .links>li>a,
  .links button {
    width: 100%;
    min-height: 58px;
    padding: 0;
    font-size: 20px;
    justify-content: space-between
  }

  .links button svg {
    width: 16px;
    height: 11px;
    margin-right: 4px
  }

  .links button.here,
  .links>li>a.router-link-active {
    color: var(--cherry)
  }

  .mega {
    padding: 0 0 18px
  }

  .cols {
    display: grid;
    gap: 18px
  }

  .mega li a,
  .extra a {
    display: flex;
    align-items: center;
    min-height: 46px
  }

  .extra {
    margin-top: 24px;
    padding: 18px;
    background: #eef3f3
  }

  .extra ul {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 20px
  }

  .menu-open {
    overflow: hidden
  }
}

@media(max-width:480px) {
  .site .brand {
    font-size: 21px;
    line-height: 1.05
  }

  .site .brand small {
    display: none
  }
}

@media(max-width:360px) {
  .site .brand img {
    width: 36px;
    height: 36px
  }

  .site .brand {
    font-size: 20px;
    gap: 9px
  }
}

@media(prefers-reduced-motion:no-preference) {
  .links button svg {
    transition: transform .15s
  }
}

@media print {
  .site {
    position: static
  }

  .find,
  .burger,
  #main-nav {
    display: none !important
  }
}
</style>
