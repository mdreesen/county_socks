<script lang="ts" setup>
const props = defineProps({
    source: {
        type: String,
        required: true
    },
    alt: {
        type: String,
        required: false
    }
})
</script>

<template>
    <NuxtImg :src="props.source" :alt="props.alt" />
</template>