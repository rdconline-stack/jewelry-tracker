<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'close', res?: any): void
}>()
const title = ref($t('create') + $t('stock') + $t('stone'));
const form = ref()
const payload = ref<any>({
	id: null,
	avatarUrl: null,
	shapeId: null,
	typeId: null,
	code: null,
	color: null,
	colorCode: null,
	description: null,
	priceAsQuantity: null,
	priceAsWeight: null,
	length: null,
	width: null,
	depth: null,
	isExistLength: true
});
const loading = ref(false);
const create = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		loading.value = true;
		try {
			const lengthFix = Number(payload.value.length).toFixed(1)
			if (!payload.value.isExistLength) await useStone().createLength({
				id: null,
				length: lengthFix,
			});
			const res = await useStone().createStock(payload.value);
			if (res) emit('close', res.code);
		} catch (e) {
			console.log(e);
		} finally {
			loading.value = false;
		}
	}
}
</script>

<template>
	<UtilDialogCard
		:title
		icon="plus"
		@close="emit('close')"
	>
		<InventoryStoneForm
			v-model:form="form"
			v-model="payload"
		/>
		<template #submit>
			<v-btn
				:loading
				@click="create"
			> Create
			</v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>