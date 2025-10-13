<script
	setup
	lang="ts"
>
import {cannotSmallerThan, needBiggerThan} from "~/utils/validate-form";

const props = defineProps<{
	item: any;
}>();
const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'pick', item: any): void;
}>()
const form = ref<any>()
const payload = ref({
	id: null,

	code: null,
	color: null,
	depth: null,
	length: null,
	width: null,
	shapeId: null,
	typeId: null,
	avatarUrl: null,
});
const submitData = ref({
	price: 0,
	quantity: 0,
	unit: 'គ្រាប់',
	total: 0
});


const total = computed(() => Number(submitData.value.price) * Number(submitData.value.quantity));
const submit = async () => {
	const {valid} = await form.value.validate()
	if (valid) {
		if (submitData.value.unit == 'គ្រាប់') submitData.value.quantity = Math.floor(submitData.value.quantity);
		submitData.value.total = total.value;
		emit('pick', {...payload.value, ...submitData.value})
	}
}
onMounted(() => {
	Object.keys(payload.value).forEach((key) => {
		payload.value[key] = props.item[key];
	})
})
</script>

<template>
	<UtilDialogCard
		:title="$t('setSellPriceStone')"
		icon="package-down"
		@close="emit('close')"
	>
		<InventoryCardItem :item/>
		<v-divider class="ma-2"/>
		<v-form ref="form">
			<v-sheet
				width="300"
				class="pa-2 d-flex flex-column ga-2"
			>
				<v-text-field
					reverse
					active
					type="number"
					hide-spin-buttons
					autofocus
					prefix="x"
					:rules="[
						v=> needFillNumber(v),
						v=> needBiggerThan(v, 0)
					]"
					@focusin="$event.target.select()"
					v-model="submitData.quantity"
				>
					<template #prepend>
						<v-sheet
							min-width="120"
							class="text-body-2"
						>
							{{ $t('quantity') }}:
						</v-sheet>
					</template>
				</v-text-field>
				<div class="d-flex flex-row align-center justify-space-between">
					<div class="text-body-2">{{ $t('unitSale') }}:</div>
					<v-btn-toggle
						border
						divided
						mandatory
						color="accent"
						v-model="submitData.unit"
					>
						<v-btn
							value="គ្រាប់"
						>គ្រាប់(P)
						</v-btn>
						<v-btn value="ការ៉ាត់">ការ៉ាត់(Carat)</v-btn>
					</v-btn-toggle>
				</div>
				<v-text-field
					reverse
					active
					type="number"
					hide-spin-buttons
					prefix="$"
					:rules="[
						v=> needFillNumber(v),
						v=>cannotSmallerThan(v, 0)
					]"
					@focusin="$event.target.select()"
					v-model="submitData.price"
					@keydown.enter="submit"
				>
					<template #prepend>
						<v-sheet
							min-width="120"
							class="text-body-2"
						>
							{{ $t('unitPrice') }}:
						</v-sheet>
					</template>
				</v-text-field>
				<v-text-field
					readonly
					reverse
					active
					hide-spin-buttons
					hide-details
					variant="solo-filled"
				>
					<template #prepend>
						<v-sheet
							min-width="120"
							class="text-body-2 font-weight-bold"
						>
							{{ $t('total') }}
						</v-sheet>
					</template>
					<template #default>
						<div class="font-weight-bold text-primary">{{ formatCurrency(total, 'standard', 2) }}</div>
					</template>
				</v-text-field>
			</v-sheet>
		</v-form>

		<template #submit>
			<v-btn
				text="ok"
				@click="submit"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>