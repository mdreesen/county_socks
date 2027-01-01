<script lang="ts" setup>
    const props = defineProps({
        label: {
            type: String,
            required: true
        }
    })
</script>

<template>
    <h2 v-html="props.label" />
</template>