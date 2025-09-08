<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	item: any
	keyId: string
}>(), {
	keyId: 'id'
});
const jewelryId = computed(() => prop.item[prop.keyId])

</script>

<template>
	<UtilDialogCard
		:title="item?.code || item.jewelryCode"
		icon="record-rec"
	>
		<JewelryRecord
			:valid-dialog="false"
			:jewelry-id="jewelryId"
		/>
	</UtilDialogCard>
</template>

<style scoped>

</style>