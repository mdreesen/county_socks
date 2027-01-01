<script lang="ts" setup>
    const props = defineProps({
        label: {
            type: String,
            required: true
        }
    })
</script>

<template>
    <h1 v-html="props.label"></h1>
</template>