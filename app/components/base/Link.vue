<script lang="ts" setup>
    const props = defineProps({
        path: {
            type: String,
            required: true
        },
        icon: {
            type: String,
        },
        label: {
            type: String,
        }
    })
    </script>

<template>
    <NuxtLink :to="props.path">
        <baseIcon v-if="props.icon":icon="props.icon" />
        <span v-html="props.label" />
    </NuxtLink>
</template>