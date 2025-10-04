<script
	setup
	lang="ts"
>

import {cannotSmallerThan, needFillNumber} from "~/utils/validate-form";
import formatMaterialRateWeight from "~/utils/fix/format-material-rate-weight";
import {useMenu} from "#imports";
import {PaymentPOSPickStone} from "#components";

const props = defineProps<{
	item: any,
	materialRates: any[],
}>();

const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'select', payload: any): void
}>()
const title = $t('pick') + $t('jw');
const icon = 'auto-mode';
const viewState = ref<'default' | 'record'>('default');

const payload = ref<any>({
	triggerIndex: null,
	custom: false,
	jewelryCode: null,
	materialCode: null,
	materialAskRate: 0,
	netLevel: null,
	weight: null,
	shellWeight: null,

	laborCost: 0,
	chromeCost: 0,
	settingCost: 0,
	stones: [],
});

const form = ref<any>(null);
const materialMap = useState<any>('materialMap', () => {
	return {}
});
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
		payload.value.total = total.value;
		emit('select', payload.value);
		emit('close');
	}
};

const dialog = ref<boolean>(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});

const onStockStone = () => {
	component.value = PaymentPOSPickStone;
	bind.value = {
		prop: {},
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

onMounted(() => {
	if (props.item.obj.triggerIndex >= 0) {
		Object.keys(props.item.obj).forEach(key => {
			payload.value[key] = props.item.obj[key];
		})
	}
	if (!props.item.obj.triggerIndex) {
		payload.value.weight = props.item.updatedWeight;
		payload.value.jewelryCode = props.item.code;
		payload.value.materialCode = props.item.materialCode;
		payload.value.netLevel = props.item.netLevel;
		payload.value.materialAskRate = Array.from(props.materialRates).find(v => v.code === props.item.materialCode).ask;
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
			<div>
				<v-btn
					variant="tonal"
					append-icon="mdi-diamond-stone"
					:text="$t('addOnStoneSell')"
					@click="onStockStone"
				/>
			</div>
		</template>
		<template #default>
			<v-form ref="form">
				<div class="d-flex flex-row ga-1">
					<div class="d-flex flex-column ga-2">
						<UtilJewelryInformation
							:item
							width="400"
							hide-weight
						/>
						<v-card
							:width="400"
							:height="400"
						>
							<v-img
								:height="400"
								:src="useImageUrl(item.avatarUrl, '' ,'')"
								:lazy-src="useImageUrl(item.avatarUrl, 20,20)"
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
						width="400"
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
									<span class="text-success">{{ formatNum(item.updatedWeight) }}</span>
								</template>
								<template #prepend>
									<v-sheet
										class="text-body-2"
										min-width="180"
									>
										ទម្ងន់បញ្ចប់ៈ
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
									>{{ Math.ceil(payload.netLevel) }}%
									</v-chip>
									<span class="px-1">=</span>
								</template>
								<template #prepend>
									<v-sheet
										class="text-body-2"
										min-width="150"
									>
										ទម្ងន់សុទ្ធ({{ materialMap[payload.materialCode]?.title }}):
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
							<v-text-field
								readonly
								type="number"
								reverse
								hide-details
								variant="solo"
							>
								<template #prepend-inner>
									<span class="px-1">x</span>
									<div
										class="font-weight-bold"
									>{{ formatNum(payload?.materialAskRate) }}
									</div>
									<span class="px-1">=</span>
								</template>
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
										{{
											formatMaterialRateWeight(payload.weight, payload.netLevel, payload.materialAskRate)
										}}
									</span>
								</template>
							</v-text-field>
						</div>
						<v-divider/>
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
										class="text-body-2 font-weight-bold"
										min-width="220"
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
										min-width="220"
									>
										សរុប៖
									</v-sheet>
								</template>
							</v-text-field>
						</div>
					</v-sheet>
					<PaymentStoneCart
						v-model:stones="payload.stones"
						#="{stones, add, remove, reset}"
					>
						<v-sheet
							border
							rounded
							class="pa-0"
						>
							<PaymentTableStoneSell
								:stones
								v-if="payload.stones.length >0"
							/>
						</v-sheet>
					</PaymentStoneCart>

				</div>
			</v-form>

		</template>
		<template #submit>
			<v-btn
				text="add"
				append-icon="mdi-plus"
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