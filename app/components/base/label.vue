<script lang="ts" setup>
    const props = defineProps({
        label: {
            type: String,
            required: true
        }
    })
</script>

<template>
    <span v-html="props.label"></span>
</template>