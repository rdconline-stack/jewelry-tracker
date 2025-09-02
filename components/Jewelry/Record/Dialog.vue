<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>()
</script>

<template>
	<UtilDialogCard
		:title="item.code"
		icon="record-rec"
	>
		<JewelryRecord :jewelry-id="item.id"/>
	</UtilDialogCard>
</template>

<style scoped>

</style>