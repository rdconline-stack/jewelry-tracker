<script
	setup
	lang="ts"
>

import {PaymentPOSPickStone} from "#components";
import calculateWeightPrice from "~/utils/fix/calculate-weight-price";
import MaterialSelect from "~/components/Jewelry/Util/MaterialSelect.vue";

const props = defineProps<{
	item: any,
	index: number,
	materialRates: any[],
}>();

const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'select', payload: any): void
}>()
const title = $t('pick') + $t('customize') + $t('jw');
const icon = 'refresh-auto';

const dialog = ref<boolean>(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});

const payload = ref<any>({
	custom: true,

	avatarUrl: null,
	jewelryCode: null,
	materialCode: null,
	materialAskRate: 0,
	netLevel: null,

	weight: null,
	weightNet: null,
	weightPrice: null,

	shellWeight: null,
	laborCost: 0,
	chromeCost: 0,
	settingCost: 0,

	stones: [],
});

const form = ref<any>(null);
const weightNet = computed<number>(() => {
	if (!payload.value.weight || !payload.value.materialCode || !payload.value.netLevel) return 0;
	return calculateNetWeight(payload.value.weight, payload.value.netLevel)
});

const weightPrice = computed(() => {
	if (!payload.value.materialAskRate || !payload.value.netLevel) return 0;
	return calculateWeightPrice(payload.value.weight, payload.value.netLevel, payload.value.materialAskRate, 2);
})
const total = computed(() => {
	if (!payload.value.weight) return 0;
	const netWeight = Number(payload.value.weight * payload.value.netLevel / 100);
	const materialRatePerLi = Number(payload.value.materialAskRate / 1000)
	const addOnPrice = Number(payload.value.laborCost) + Number(payload.value.chromeCost) + Number(payload.value.settingCost);
	return netWeight * materialRatePerLi + addOnPrice;
});

const add = async () => {
	const {valid} = await form.value.validate();
	if (valid) {

		payload.value.total = total.value;
		payload.value.shellWeight = payload.value.weight;
		payload.value.weightNet = calculateNetWeight(payload.value.weight, payload.value.netLevel);
		payload.value.weightPrice = calculateWeightPrice(
			payload.value.weight,
			payload.value.netLevel,
			payload.value.materialAskRate
		);
		emit('select', payload.value);
		emit('close');
	}
};

const onStockStone = () => {
	component.value = PaymentPOSPickStone;
	bind.value = {
		prop: {
			stones: payload.value.stones
		},
		event: {
			close: () => {
				dialog.value = false;
			},
			submit: (e: any) => {
				if (e) payload.value.stones = e;
				console.log(e)
				dialog.value = false;
			}
		}
	}
	dialog.value = true;
}

const remove = (i: number) => {
	payload.value.stones.splice(i, 1);
}

const uploaded = (e: any) => {
	if (e) payload.value.avatarUrl = e
}

watch(
	() => payload.value.materialCode,
	(newValue) => {
		if (newValue)
			payload.value.materialAskRate = Array.from(props.materialRates).find(v => v.code === payload.value.materialCode).ask ?? 0;
	}
)
onMounted(() => {
	if (!props.item) {
		payload.value.jewelryCode = `#${props.index}`;
		payload.value.code = payload.value.jewelryCode;
	} else {
		Object.keys(props.item).forEach((key: string) => {
			payload.value[key] = props.item[key];
		})
	}
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		color="accent"
		@close="emit('close')"
	>
		<template #header>
			<div>{{ payload?.jewelryCode }}</div>
		</template>
		<template #default>
			<v-form ref="form">
				<div class="d-flex flex-row ga-1">
					<div class="d-flex flex-column ga-2">
						<div class="d-flex flex-row align-center justify-end text-body-2 px-3">
							<div>{{ $t('changeUrlImg') }}</div>
							<v-spacer/>
							<UtilUpload
								:crop="true"
								:crop-ratio="1"
								@uploaded="uploaded"
							/>
						</div>
						<v-card
							:width="400"
							:height="400"
						>
							<v-img
								v-if="payload.avatarUrl"
								:height="400"
								:src="useImageUrl(payload.avatarUrl, '' ,'')"
								:lazy-src="useImageUrl(payload.avatarUrl, 20,20)"
							>
								<template v-slot:placeholder>
									<div class="d-flex align-center justify-center fill-height">
										<v-progress-circular
											color="grey-lighten-4"
											indeterminate
											width="2"
											size="50"
										>
											<v-icon icon="mdi-download-circle-outline"/>
										</v-progress-circular>
									</div>
								</template>
							</v-img>
						</v-card>
					</div>
					<v-sheet
						width="300"
						border
						rounded
						class="pa-2 d-flex flex-column ga-2 justify-start"
					>
						<div>
							<v-text-field
								type="number"
								hide-spin-buttons
								autofocus
								reverse
								@focusin.prevent="$event.target.select()"
								:rules="[
									v=> needInputField(v),
									v => cannotSmallerThan(v, 0)
								]"
								v-model="payload.weight"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2 font-weight-bold"
										min-width="120"
									>
										ទម្ងន់លក់ចេញ៖
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<MaterialSelect
								required
								:filter-ask-rate="Array.from(materialRates ?? [])
									.filter(m=> m.ask)
									.map(m=> m.code)
								"
								v-model:code="payload.materialCode"
								v-model:level="payload.netLevel"
							/>
						</div>
						<div>
							<v-text-field
								readonly
								type="number"
								reverse
								hide-details
								variant="solo"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2"
										min-width="120"
									>
										ទម្ងន់សុទ្ធ:
									</v-sheet>
								</template>
								<template #default>
									<span class="text-high-emphasis text-accent">
										{{ formatNum(weightNet) }}
									</span>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								type="number"
								hide-spin-buttons
								reverse
								@focusin.prevent="$event.target.select()"
								v-model="payload.materialAskRate"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2"
										min-width="120"
									>
										{{ $t('materialAskRate') }}:
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								type="number"
								reverse
								readonly
								variant="solo-filled"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2"
										min-width="120"
									>
										តម្លៃទម្ងន់:
									</v-sheet>
								</template>
								<template #default>
									<span>{{ formatCurrency(weightPrice, 'standard', 2) }}</span>
								</template>
							</v-text-field>
						</div>
						<v-divider/>
						<div>
							<v-text-field
								active
								density="compact"
								type="number"
								hide-spin-buttons
								reverse
								prefix="$"
								@focusin.prevent="$event.target.select()"
								:rules="[
																		v =>  needFillNumber(v),
																		v => cannotSmallerThan(v, 0)
																	]"
								v-model="payload.laborCost"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2 font-weight-bold d-flex flex-row align-center"
										min-width="120"
									>
										តម្លៃឈ្នួល៖
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								active
								density="compact"
								type="number"
								hide-spin-buttons
								reverse
								prefix="$"
								@focusin.prevent="$event.target.select()"
								:rules="[
																		v =>  needFillNumber(v),
																		v => cannotSmallerThan(v, 0)
																	]"
								v-model.number="payload.chromeCost"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2 font-weight-bold"
										min-width="120"
									>
										តម្លៃក្រូម៉េ៖
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								active
								density="compact"
								type="number"
								hide-spin-buttons
								prefix="$"
								reverse
								@focusin.prevent="$event.target.select()"
								:rules="[
																		v =>  needFillNumber(v),
																		v => cannotSmallerThan(v, 0)
																	]"
								v-model="payload.settingCost"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2 font-weight-bold"
										min-width="120"
									>
										តម្លៃដាំ៖
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<v-divider/>
						<div class="d-flex flex-row align-center justify-space-between text-body-2">
							<pre>{{ $t('add') }}</pre>
							<div>
								<v-btn
									variant="tonal"
									rounded
									:text="$t('stone')"
									append-icon="mdi-diamond"
									@click="onStockStone"
								/>
							</div>
						</div>
						<v-divider/>
						<div>
							<v-text-field
								variant="solo-filled"
								readonly
								reverse
								hide-details
							>
								<template #default>
									<span class="font-weight-bold text-body-1 text-indigo">{{ formatCurrency(total)
										}}</span>
								</template>
								<template #prepend>
									<v-sheet
										class="text-body-2 font-weight-bold"
										min-width="120"
									>
										សរុប៖
									</v-sheet>
								</template>
							</v-text-field>
						</div>
					</v-sheet>
					<!--<editor-fold desc="Stone">-->
					<div
						v-if="payload.stones.length >0"
						class="bg-indigo-lighten-5 rounded pr-1"
					>
						<div class="text-center text-body-2 pa-2">{{ $t('recheckStoneTable') }}
							<v-icon icon="mdi-diamond-stone"/>
						</div>
						<PaymentTableStoneSell
							height="518"
							:model-value="payload.stones"
							@remove="remove"
						/>
					</div>
					<!--</editor-fold>-->
				</div>
			</v-form>
		</template>
		<template #submit>
			<v-btn
				variant="elevated"
				:text="item ? 'update':'add'"
				:append-icon="item ? 'mdi-restart':'mdi-plus'"
				:color="item ? 'accent':'primary'"
				@click="add"
			/>
		</template>
	</UtilDialogCard>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="component"
			v-on="bind.event"
			v-bind="bind.prop"
		/>
	</v-dialog>
</template>

<style scoped>

</style>