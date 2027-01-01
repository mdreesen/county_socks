<script lang="ts" setup>
const props = defineProps({
    icon: {
        type: String,
        default: ''
    },
    styles: {
        type: String,
        default: ''
    },
    size: {
        type: String,
        default: '24'
    }
});
</script>

<template>
    <Icon :class="props.styles" :icon="props.icon" :size="props.size" />
</template>