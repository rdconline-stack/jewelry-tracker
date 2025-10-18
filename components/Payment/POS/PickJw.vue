<script
	setup
	lang="ts"
>

import {PaymentPOSPickStone} from "#components";
import calculateWeightPrice from "~/utils/fix/calculate-weight-price";

const props = defineProps<{
	isEdit?: boolean,
	item: any,
	materialRates: any[],
}>();

const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'select', payload: any): void
}>()
const title = $t('pick') + $t('jw');
const icon = 'auto-mode';

const payload = ref<any>({
	index: null,
	custom: false,
	avatarUrl: null,
	jewelryCode: null,
	code: null,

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

	metaData: null,
});

const dialog = ref<boolean>(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});

const form = ref<any>(null);
const materialMap = useState<any>('materialMap', () => {
	return {}
});


const currentMaterialAsk = ref(null);
const lastMaterialAsk = ref(null);
const weightPrice = computed(() => {
	if (!payload.value.weight || !payload.value.materialAskRate || !payload.value.netLevel) return 0;
	return calculateWeightPrice(payload.value.weight, payload.value.netLevel, payload.value.materialAskRate, 2);
})
const total = computed(() => {
	if (!payload.value.weight) return;
	const netWeight = Number(payload.value.weight * payload.value.netLevel / 100);
	const materialRatePerLi = Number(payload.value.materialAskRate / 1000)
	const addOnPrice = Number(payload.value.laborCost) + Number(payload.value.chromeCost) + Number(payload.value.settingCost);
	return netWeight * materialRatePerLi + addOnPrice;
});


const add = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		payload.value.code = payload.value.jewelryCode;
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
			items: payload.value.stones
		},
		event: {
			close: () => {
				dialog.value = false;
			},
			submit: (e: any) => {
				if (e) payload.value.stones = e;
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
	if (e) {
		payload.value.avatarUrl = e
	}
}


onBeforeMount(() => {
	payload.value = props.item;
	const foundMaterialAsk = Array.from(props.materialRates ?? []).find(m => m.code === payload.value.materialCode) ?? 'fa';
	currentMaterialAsk.value = foundMaterialAsk;
	lastMaterialAsk.value = props.item.metaData.materialRate;
	if (lastMaterialAsk.value) {
		payload.value.materialAskRate = lastMaterialAsk.value;
	} else if (foundMaterialAsk) {
		payload.value.materialAskRate = foundMaterialAsk.ask;
	}
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		color="success"
		@close="emit('close')"
	>
		<template #header>
		</template>
		<template #default>
			<v-form ref="form">
				<div class="d-flex flex-row ga-1">
					<div class="d-flex flex-column ga-2">
						<UtilJewelryInformation
							:item="payload.metaData"
							width="400"
							hide-weight
						/>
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
						width="360"
						border
						rounded
						class="pa-2 d-flex flex-column ga-2 justify-start"
					>
						<div>
							<v-text-field
								readonly
								reverse
								hide-details
								variant="solo"
								class="font-weight-bold"
							>
								<template #default>
									<span class="text-success">{{ formatNum(item.metaData?.updatedWeight) }}</span>
								</template>
								<template #prepend>
									<v-sheet
										class="text-body-2 d-flex flex-row align-center ga-1"
										min-width="180"
									>
										<v-icon icon="mdi-check-circle-outline"/>
										ទម្ងន់បញ្ចប់៖
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								:readonly="!useMenu().checkKey('menu_payment:pos_custom_weight')"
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
										min-width="180"
									>
										<v-icon icon="mdi-scale-unbalanced"/>
										ទម្ងន់លក់ចេញ៖
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								readonly
								type="number"
								reverse
								hide-details
								variant="solo"
							>
								<template #prepend-inner>
									<span class="px-1">x</span>
									<v-chip
										size="small"
										variant="elevated"
										:color="materialMap[payload.materialCode]?.color"
									>{{ Math.ceil(payload?.netLevel) }}%
									</v-chip>
									<span class="px-1">=</span>
								</template>
								<template #prepend>
									<v-sheet
										class="text-body-2"
										min-width="150"
									>
										<v-icon icon="mdi-percent-circle"/>
										ទម្ងន់សុទ្ធ({{ materialMap[payload?.materialCode]?.title }}):
									</v-sheet>
								</template>
								<template #default>
									<span class="font-weight-bold text-accent">
										{{ formatNetWeight(payload.weight, item.netLevel) }}
									</span>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-alert
								variant="tonal"
								density="compact"
								type="success"
							>
								<div class="d-flex flex-row align-center">
									<span class="text-body-2 font-weight-bold">{{ $t('currentMaterialAskRate')
										}}៖</span>
									<v-spacer/>
									<v-chip
										color="primary"
										size="small"
										variant="elevated"
									>{{ formatNum(currentMaterialAsk?.ask) }}
									</v-chip>
								</div>
							</v-alert>
						</div>
						<div v-if="lastMaterialAsk">
							<v-alert
								variant="tonal"
								density="compact"
								type="warning"
								icon="mdi-clock-alert"
							>
								<div class="d-flex flex-row align-center">
									<span class="text-body-2 font-weight-bold">
										{{ $t('lastMaterialAskRate') }}៖</span>
									<v-spacer/>
									<v-chip
										color="accents"
										size="small"
										variant="elevated"
									>{{ formatNum(lastMaterialAsk) }}
									</v-chip>
								</div>
							</v-alert>
						</div>
						<div v-if="useMenu().checkKey('menu_payment:pos_custom_materialaskrate')">
							<v-text-field

								type="number"
								hide-spin-buttons
								reverse
								@focusin.prevent="$event.target.select()"
								:rules="[
									v=> needInputField(v),
									v => cannotSmallerThan(v, 0)
								]"
								v-model="payload.materialAskRate"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2 font-weight-bold"
										min-width="180"
									>
										<v-icon icon="mdi-refresh-circle"/>
										កែអត្រាលក់ចេញ៖
									</v-sheet>
								</template>
							</v-text-field>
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
										min-width="150"
									>
										តម្លៃទម្ងន់:
									</v-sheet>
								</template>
								<template #default>
									<span class="text-primary font-weight-bold">
										{{ formatCurrency(weightPrice) }}
									</span>
								</template>
							</v-text-field>
						</div>
						<div class="d-flex flex-row justify-end">
							<div>
								<v-alert
									color="accent"
									icon="mdi-subdirectory-arrow-right"
									density="compact"
									variant="tonal"
									v-if="item.estimatedLaborCost"
								>
									<template #append>
										<span class="text-body-2 mr-5">{{ $t('laborCostHasBeenSet') }}:</span>
										<v-chip
											color="success"
											size="small"
											variant="elevated"
										>{{ formatCurrency(item.estimatedLaborCost) }}
										</v-chip>
									</template>
								</v-alert>
							</div>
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
								v-model="payload.laborCost"
							>
								<template #prepend>
									<v-sheet
										class="text-body-2 font-weight-bold d-flex flex-row align-center"
										min-width="220"
									>
										តម្លៃឈ្នួល៖
										<v-spacer/>
										<!--										<v-chip-->
										<!--											v-tooltip:bottom="'គិត15%នៃតម្លៃទម្ងន់'"-->
										<!--											size="small"-->
										<!--											prepend-icon="mdi-sync-alert"-->
										<!--										>{{ formatCurrency(estimateLaborPrice, 'standard', 2) }}-->
										<!--										</v-chip>-->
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
										min-width="220"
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
										min-width="220"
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
															<span class="font-weight-bold text-body-1 text-indigo">{{
																	formatCurrency(total)
																}}</span>
								</template>
								<template #prepend>
									<v-sheet
										class="text-body-2 font-weight-bold"
										min-width="220"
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
				:color="!isEdit ?'success': 'accent'"
				:text="!isEdit  ? 'add':'update'"
				:append-icon="!isEdit ?'mdi-plus':undefined"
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