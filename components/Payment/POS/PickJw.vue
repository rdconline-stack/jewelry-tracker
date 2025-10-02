<script
	setup
	lang="ts"
>

import {cannotSmallerThan} from "~/utils/validate-form";
import formatMaterialRateWeight from "~/utils/fix/format-material-rate-weight";

const props = defineProps<{
	item: any,
	materialRates: any[],
}>();

const emit = defineEmits<{
	(e: 'close'): void;
}>()
const title = $t('pick') + $t('jw');
const icon = 'auto-mode';
const viewState = ref<'default' | 'record'>('default');

const payload = ref<any>({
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
const form = ref();
const add = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		jsonLog(payload.value);
	}
};
const materialMap = useState<any>('materialMap', () => {
	return {}
});

function validateCost(value: any) {
	let errors = null;
	console.log(typeof (value));
	if (!!value || isNaN(value)) {
		errors = $t('needInput');
	}

	if (value < 0) {
		errors = $t('cannotBeSmallerThan ');
	}
	return errors ? errors : true;
}

onMounted(() => {
	payload.value.weight = props.item.updatedWeight;
	payload.value.jewelryCode = props.item.jewelryCode;
	payload.value.materialCode = props.item.materialCode;
	payload.value.netLevel = props.item.netLevel;
	payload.value.materialAskRate = Array.from(props.materialRates).find(v => v.code === props.item.materialCode).ask;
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
			<dev-only>
				<v-btn-toggle
					mandatory
					border
					divided
					density="compact"
					v-model="viewState"
				>
					<v-btn
						text="default"
						value="default"
					></v-btn>
					<v-btn
						text="record"
						value="record"
					></v-btn>
				</v-btn-toggle>
			</dev-only>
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
						<div>
							<v-text-field
								type="number"
								hide-spin-buttons
								reverse
								@focusin.prevent="$event.target.select()"
								:rules="[
									v=> needInputField(v),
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
								type="number"
								hide-spin-buttons
								reverse
								@focusin.prevent="$event.target.select()"
								:rules="[
									v=> needInputField(v),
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
								type="number"
								hide-spin-buttons
								prefix="$"
								reverse
								@focusin.prevent="$event.target.select()"
								:rules="[
								v=>	validateCost(v)
									]
						"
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
					</v-sheet>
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
</template>

<style scoped>

</style>