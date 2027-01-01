<script setup lang="ts">
    import { nav_items } from '@/utils/links/nav';
</script>

<template>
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
            <ul>
                <li v-for="[to, label] in nav_items" :key="to">
                    <NuxtLink :to="to">{{ label }}</NuxtLink>
                </li>
            </ul>
        </div>
        <p class="fine">This is an independent design proposal. Details came from public county pages and need the
            county’s review before any launch.</p>
    </footer>
</template>