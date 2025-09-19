<script
	setup
	lang="ts"
>
const props = defineProps<{
	item: any,
}>();
const emit = defineEmits<{
	(e: 'close'): void
	(e: 'selected', item: any): void
}>();
const form = ref<any>(null);
const payload = ref<any>({
	avatarUrl: props.item.avatarUrl,
	stoneId: props.item.id,
	typeId: props.item.typeId,
	typeName: null,
	shapeId: props.item.shapeId,
	shapeAvatarUrl: null,
	code: props.item.code,
	color: props.item.color,
	colorCode: props.item.colorCode,
	priceAsQuantity: props.item.priceAsQuantity,
	priceAsWeight: props.item.priceAsWeight,
	length: props.item.length,
	width: props.item.width,
	depth: props.item.depth,
	quantity: null,
	weight: null,
	totalPrice: null
});
const selected = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		emit('selected', payload.value);
	}
}
</script>

<template>
	<v-form ref="form">
		<UtilDialogCard
			title="ជ្រើសរើសស្តុកទិញចូល"
			icon="plus-circle"
			@close="emit('close')"
		>
			<div class="pa-1 d-flex flex-column ga-4">
				<InventoryCardItem
					width="320"
					:item
				/>
				<div class="d-flex flex-row ga-2">
					<v-text-field
						active
						suffix="ct"
						width="100"
						type="number"
						autofocus
						hide-spin-buttons
						:label="$t('weight') + '(ct)'"
						:rules="[
								 v => !!v  || $t('needInput'),
								 v => v >= 0 || $t('cannotSmallerThan') + '0',
								 v => /^-?\d+(\.\d+)?$/.test(v) || $t('specificSign')
							]"
						v-model="payload.weight"
					></v-text-field>
					<v-text-field
						active
						suffix="p"
						width="100"
						type="number"
						hide-spin-buttons
						:label="$t('quantity') + '(p)'"
						:rules="[
							v => !!v  || $t('needInput'),
							v => v >= 0 || $t('cannotSmallerThan') + '0',
							v => /^\d+$/.test(v) || $t('specificSign')
						]"
						v-model="payload.quantity"
					></v-text-field>
				</div>
				<v-text-field
					active
					suffix="$"

					:rules="[
								 v => !!v  || $t('needInput'),
								 v => v >= 0 || $t('cannotSmallerThan') + '0',
								v => /^-?\d+(\.\d+)?$/.test(v) || $t('specificSign')
							]"
					@keydown.enter="selected"
					v-model="payload.totalPrice"
				>
					<template #prepend>
						<v-sheet
							width="148"
							class="font-weight-bold text-body-2"
						>តម្លៃសរុបទិញចូល៖
						</v-sheet>
					</template>
				</v-text-field>
			</div>
			<template #submit>
				<v-btn
					variant="flat"
					text="add"
					@click="selected"
				/>
			</template>
		</UtilDialogCard>
	</v-form>
</template>

<style scoped>

</style>