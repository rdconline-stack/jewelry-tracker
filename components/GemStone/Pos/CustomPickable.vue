<script
	setup
	lang="ts"
>
const {item} = defineProps<{
	item: any
}>();

const emit = defineEmits<{
	(e: 'selected', item: any): void;
	(e: 'close'): void;
}>()

const refInput = ref()

const stoneMap = useState<any>('stoneMap');
const shapeMapById = useState<any>('shapeMapById');

const form = ref(false)

const state = ref({
	pickUnit: 'ct',
	pricePerUnit: item.priceAsWeight ? item.priceAsWeight : null,
	inputQuantity: 1,
	validateStock: item.weight,
	total: null,
})

const selectableItem = ref({
	id: item.id,
	code: item.code,
	weight: item.weight,
	priceAsWeight: item.priceAsWeight,
	quantity: item.quantity,
	priceAsQuantity: item.priceAsQuantity,
	shapeId: item.shapeId,
	typeId: item.typeId,
	color: item.color,
	length: item.length,
	width: item.width,
	
	weightSell: null,
	priceAsWeightSell: null,
	quantitySell: null,
	priceAsQuantitySell: null,
	totalPrice: null,
});
const updateStateInput = (event: any) => {
	switch (event) {
		case 'ct': {
			state.value.pricePerUnit = item.priceAsWeight ? item.priceAsWeight : null
			state.value.validateStock = item.weight
			break;
		}
		case 'p': {
			state.value.pricePerUnit = item.priceAsQuantity ? item.priceAsQuantity : null
			state.value.validateStock = item.quantity
			break;
		}
	}
	refInput.value.focus()
}
const validateTotal = computed(() => {
	switch (state.value.pickUnit) {
		case 'ct': {
			selectableItem.value.totalPrice = state.value.inputQuantity * state.value.pricePerUnit
			return formatNumber(state.value.inputQuantity * state.value.pricePerUnit, 'standard', 2)
		}
		case 'p': {
			selectableItem.value.totalPrice = parseInt(state.value.inputQuantity) * parseFloat(state.value.pricePerUnit);
			return formatNumber(parseInt(state.value.inputQuantity) * parseFloat(state.value.pricePerUnit), 'standard', 2);
		}
	}
	return 0
})


const onSelectable = () => {
	switch (state.value.pickUnit) {
		case 'ct': {
			selectableItem.value.quantitySell = null
			selectableItem.value.priceAsQuantitySell = null;
			selectableItem.value.weightSell = state.value.inputQuantity;
			selectableItem.value.priceAsWeightSell = state.value.pricePerUnit;
			break
		}
		case 'p': {
			selectableItem.value.quantitySell = parseInt(state.value.inputQuantity)
			selectableItem.value.priceAsQuantitySell = state.value.pricePerUnit;
			selectableItem.value.weightSell = null;
			selectableItem.value.priceAsWeightSell = null;
			break;
		}
	}
	emit('selected', selectableItem.value)
}
onMounted(() => {
	refInput.value.focus()
})
</script>

<template>
	<v-card min-width="600">
		<v-form
			v-model="form"
			@submit.prevent="onSelectable"
		>
			<v-card-title class="text-body-2 d-flex flex-row align-center ga-2">
				<span>{{ item.code }}</span>
				<v-spacer/>
				<v-chip
					v-if="item.color"
					size="small"
				>{{ item.color }}
				</v-chip>
				<v-chip
					class="font-weight-bold"
					size="small"
				>{{ stoneMap[item.typeId]?.name }}
				</v-chip>
				<v-chip
					class="font-weight-bold"
					size="small"
				>{{ shapeMapById[item.shapeId]?.shapeName.toUpperCase() }}
				</v-chip>
				<div>
					<b>{{ item.length }}mm</b>
					<span
						v-if="!shapeMapById[item.shapeId].isWidthEqual"
					>
					x {{ item.width }}
				</span>
				</div>
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2">
				<v-row dense>
					<v-col class="border rounded pa-2">
						<strong>{{ $t('current') + $t('stock') }}</strong>
						<div class="d-flex flex-row justify-space-between pt-3">
							<div>{{ $t('carats') }}(ct):</div>
							<div class="d-flex flex-column align-end">
								<div>{{ formatNumber(item.weight, 'standard', 2) }}</div>
								<v-chip
									size="small"
									color="indigo"
									v-if="item.priceAsWeight"
								><b>{{ formatNumber(item.priceAsWeight, 'standard', 1) }} $</b>/ct
								</v-chip>
								<v-chip
									size="small"
									color="red"
									v-else
								><b>មិនបានកណត់ $</b>/ct
								</v-chip>
							</div>
						</div>
						<div class="d-flex flex-row justify-space-between pt-2">
							<div>{{ $t('quantity') }}(pcs):</div>
							<div class="d-flex flex-column align-end">
								<div>{{ formatNumber(item.quantity, 'standard', 2) }}</div>
								<v-chip
									size="small"
									color="indigo"
									v-if="item.priceAsWeight"
								><b>{{ formatNumber(item.priceAsQuantity, 'standard', 1) }} $</b>/p
								</v-chip>
								<v-chip
									size="small"
									color="red"
									v-else
								><b>មិនបានកណត់ $</b>/p
								</v-chip>
							</div>
						</div>
					</v-col>
					<v-col
						cols="7"
						class="pa-2"
					>
						<strong>{{ $t('sellState') }}</strong>
						<div class="d-flex flex-row justify-space-between align-center">
							<div>{{ $t('pickUnit') }}</div>
							<v-btn-toggle
								density="comfortable"
								mandatory
								border
								divided
								selected-class="font-weight-bold"
								v-model="state.pickUnit"
								@update:model-value="updateStateInput"
							>
								<v-btn
									text="ct(ការ៉ាត់)"
									value="ct"
								></v-btn>
								<v-btn
									text="p(គ្រាប់)"
									value="p"
								></v-btn>
							</v-btn-toggle>
						</div>
						<div class="d-flex flex-row justify-space-between align-center pt-2">
							<div class="text-indigo font-weight-bold">{{ $t('pricePerUnit') }}</div>
							<div>
								<v-text-field
									type="number"
									width="170"
									hide-details
									active
									suffix="$"
									hide-spin-buttons
									ref="refInput"
									class="text-indigo font-weight-bold"
									@focusin="$event.target.select()"
									v-model="state.pricePerUnit"
									:rules="[
										v => !!v || $t('needToFill'),
										v => v >= 0 || $t('cannotSmallerThan')
									]"
								></v-text-field>
							</div>
						</div>
						<div class="d-flex flex-row justify-space-between align-center pt-2">
							<div>{{ state.pickUnit === 'ct' ? $t('weight') + '(CT)' : $t('quantity') + '(P)' }}</div>
							<div>
								<v-text-field
									width="170"
									active
									@focusin="$event.target.select()"
									:suffix="state.pickUnit"
									v-model="state.inputQuantity"
									:rules="[
									v => !!v || $t('needToFill'),
									v => v <= state.validateStock || $t('cannotBiggerThan') + $t('currentStock'),
									v => v > 0 || $t('atLeast') + $t('biggerThan') + '0'
 								]"
								></v-text-field>
							</div>
						</div>
						<div class="d-flex flex-row justify-space-between align-center pt-2">
							<div>{{ $t('total') + ':' }}</div>
							<div>
								<v-text-field
									class="font-weight-bold"
									readonly
									width="170"
									hide-details
									active
									suffix="$"
									:model-value="validateTotal"
								></v-text-field>
							</div>
						</div>
					
					</v-col>
				
				</v-row>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<UtilBtnClose @close="emit('close')"/>
				<v-spacer/>
				<v-btn
					type="submit"
					:disabled="!form"
					:text="$t('pick')"
					variant="flat"
				/>
			</v-card-actions>
		</v-form>
	</v-card>
</template>

<style scoped>

</style>