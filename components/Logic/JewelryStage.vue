<script
	setup
	lang="ts"
>
defineProps<{
	value: string;
}>()

const stageMap = useState<any>('StageJewelryMap')
</script>

<template>
	<slot :stageMap="stageMap[value]"></slot>
</template>

<style scoped>

</style>