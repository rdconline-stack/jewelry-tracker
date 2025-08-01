<script
	setup
	lang="ts"
>
const prop = defineProps<{
	value: string;
}>()
const stages = useJewelry().stages()
const stageMap = computed(() => stages.find(item => item.value.toLowerCase() == prop.value.toLowerCase()))
</script>

<template>
	<slot :stageMap="stageMap"></slot>
</template>

<style scoped>

</style>