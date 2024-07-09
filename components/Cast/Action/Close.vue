<script setup lang="ts">
import type {ListCast} from "~/types/cast";

const prop = defineProps<{
	item: ListCast
}>();
</script>

<template>
	{{ item.id }}
</template>

<style scoped>

</style>