<script
	setup
	lang="ts"
>
import type {CountedItem, GemItem} from "~/types/gem";
import {useToNumber} from "@vueuse/core";

const prop = defineProps<{
	item: GemItem
}>();
const emit = defineEmits<{
	(e: 'close', item: CountedItem): void;
}>();
const dialog = ref(false);
const counted = ref<any>();
const shapeMap = useState<any>('shapeMap');
const response = ref<'found' | 'abandon' | undefined>(undefined);
const resource = ref([
	{
		title: 'ស្តុក',
		value: 'stock'
	},
	{
		title: 'អតិថិជន',
		value: 'customer'
	}
	, {
		title: 'Unknown',
		value: 'unknown'
	}
]);
const stoneTypes = useState<any[]>('stoneTypes');
const submitData = ref<CountedItem>({
	photoUrl: null,
	shape: prop.item.shape,
	width: prop.item.width,
	length: prop.item.length,
	quantity: prop.item.quantity,
	weightCT: prop.item.weightCT,
	resource: null,
	stoneTypeId: null,
	countedQuantity: null,
	countedWeightCT: null,
	countedWeightL: null
});

const sizeCharts = useState<any[]>('sizeChart');
const foundStoneObject = ref<any>();
const refQuantity = ref();
const msgError = ref<string>();
const iconError = ref<'mdi-information-slab-circle-outline' | 'mdi-folder-alert-outline' | 'mdi-stack-overflow'>()
const activeDialog = () => {
	dialog.value = true;
};
const uploadImg = (event: any) => {
	submitData.value.photoUrl = event;
}
const updateStoneType = (stoneTypeId: number) => {
	let filterFind = sizeCharts.value;
	filterFind = filterFind.filter((e: any) => e.shapeName === submitData.value.shape);
	filterFind = filterFind.filter((e: any) => e.length === submitData.value.length);
	filterFind = filterFind.filter((e: any) => e.width === submitData.value.width);
	filterFind = filterFind.filter((e: any) => e.typeId === stoneTypeId);
	if (filterFind.length > 0) {
		foundStoneObject.value = filterFind[0];
		response.value = 'found';
	} else {
		foundStoneObject.value = {};
		response.value = 'abandon';
	}
	submitData.value.countedQuantity = 0;
	refQuantity.value.focus();
};
const updateCountedQuantity = () => {
	if (response.value === 'found' && submitData.value.countedQuantity) {
		submitData.value.countedWeightCT = useToNumber(
			(submitData.value.countedQuantity * foundStoneObject.value.weightCt).toFixed(2)
		).value;
		submitData.value.countedWeightL = useToNumber(
			(submitData.value.countedQuantity * foundStoneObject.value.weightL).toFixed(2)
		).value;
		
	}
}
const updateCountedWeightCT = () => {
	if (response.value === 'found' && submitData.value.countedWeightCT) {
		submitData.value.countedQuantity = Number(
			(submitData.value.countedWeightCT / foundStoneObject.value.weightCt).toFixed(0)
		);
		submitData.value.countedWeightL = Number(
			(submitData.value.countedWeightCT * foundStoneObject.value.weightL / foundStoneObject.value.weightCt).toFixed(2)
		);
	} else if (submitData.value.countedWeightCT) {
		submitData.value.countedWeightL = Number((submitData.value.countedWeightCT * 26.666 / 5).toFixed(2))
	}
};
const updateCountedWeightL = () => {
	if (response.value === 'found' && submitData.value.countedWeightL) {
		submitData.value.countedWeightCT = Number(
			(submitData.value.countedWeightL * foundStoneObject.value.weightCt / foundStoneObject.value.weightL).toFixed(2)
		);
		submitData.value.countedQuantity = Number(
			(submitData.value.countedWeightL / foundStoneObject.value.weightL).toFixed(0)
		);
	} else if (submitData.value.countedWeightL) {
		submitData.value.countedWeightCT = Number(
			(submitData.value.countedWeightL * 5 / 26.666).toFixed(2)
		);
	}
}

const validateSubmit = computed(() => {
	if (Number(submitData.value?.countedQuantity) > (submitData.value.quantity - Number(prop.item.currentQuantity))) {
		msgError.value = 'លើសតម្រូវការ'
		iconError.value = 'mdi-stack-overflow'
		return true
	}
	if (!submitData.value.stoneTypeId) {
		msgError.value = 'រើសប្រភេទត្បូង';
		iconError.value = 'mdi-information-slab-circle-outline'
		return true
	}
	if (Number(submitData.value?.countedQuantity) < 1) {
		msgError.value = 'យ៉ាងហោច១គ្រាប់'
		iconError.value = 'mdi-folder-alert-outline'
		return true
	}
	if (!submitData.value.resource) {
		msgError.value = 'រើសប្រភព';
		iconError.value = 'mdi-folder-alert-outline'
		return true
	}
	return false
})
const inputIntoSet = () => {
	emit('close', submitData.value);
	dialog.value = false
	submitData.value.photoUrl = null;
	submitData.value.resource = null
}
</script>

<template>
	<slot
		:dialog="activeDialog"
		:counted="counted"
	/>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<v-card
			class="text-body-2"
		>
			<v-card-title class="text-body-2 font-weight-bold">
				{{ $t('prepareStone') }}
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2 d-flex flex-row ">
				<v-sheet
					width="350"
				>
					<!--<editor-fold desc="Form Input">-->
					<v-sheet
						border
						class="d-flex flex-row align-center border-dashed pa-2"
					>
						<!--<editor-fold desc="Prop exist value">-->
						<UtilImage
							:border="false"
							:src="shapeMap[item.shape].avatarUrl"
						/>
						<v-spacer/>
						<div class="d-flex flex-column align-end ga-2">
							<div>{{ $t('size') }}៖ <b class="text-indigo">{{ item.length }}mm </b> X {{ item.width }}
							</div>
							<div>
								{{ $t('weight') }}៖<b>{{ item.weightCT }} ct</b>
							</div>
							<div>
								{{ $t('quantity') }}៖ <b>{{ item.quantity }} p</b> ({{ item.currentQuantity }})
							</div>
						</div>
						<!--</editor-fold>-->
					</v-sheet>
					<div class="d-flex flex-row align-center my-3 pb-3">
						<v-responsive
							max-width="210"
							min-width="220"
							class="pt-2"
						>
							<v-select
								prepend-icon="mdi-palette-swatch-variant"
								:label="$t('stoneType')"
								density="comfortable"
								variant="outlined"
								item-title="name"
								item-value="id"
								hide-details
								:items="stoneTypes"
								v-model="submitData.stoneTypeId"
								@update:model-value="updateStoneType"
							></v-select>
						</v-responsive>
						<div
							v-if="response"
							:class="response === 'found' ? 'text-success' : 'text-error'"
							class="flex-fill text-end text-uppercase"
						>{{ response }}
							<v-icon
								:icon="response === 'found' ? 'mdi-check-circle' : 'mdi-close-circle'"
								:color="response === 'found' ? 'success' : 'error'"
							/>
						</div>
					</div>
					<v-row dense>
						<v-col>
							<v-text-field
								:label="$t('quantity')"
								variant="outlined"
								density="comfortable"
								suffix="p"
								type="number"
								hide-spin-buttons
								active
								ref="refQuantity"
								v-model="submitData.countedQuantity"
								@update:model-value="updateCountedQuantity"
								@focusin="$event.target.select()"
							>
								<template #details>
									<div class="pa-0">ខ្វះ៖ <b
										class="text-error"
										v-if="item.currentQuantity"
									>{{
											item.quantity - (item.currentQuantity || 0)
										}}</b></div>
								</template>
							</v-text-field>
						</v-col>
						<v-col>
							<v-text-field
								:label="$t('weightL')"
								variant="outlined"
								density="comfortable"
								suffix="l"
								type="number"
								hide-spin-buttons
								active
								v-model="submitData.countedWeightL"
								@update:model-value="updateCountedWeightL"
							>
								<template #details>
									<div
										class="font-weight-bold text-indigo-accent-4"
										v-if="response=== 'found'"
									>{{ foundStoneObject.weightL }} /P
									</div>
								</template>
							</v-text-field>
						</v-col>
						<v-col>
							<v-text-field
								:label="$t('weightCT')"
								variant="outlined"
								density="comfortable"
								suffix="ct"
								type="number"
								hide-spin-buttons
								active
								v-model="submitData.countedWeightCT"
								@update:model-value="updateCountedWeightCT"
							>
								<template #details>
									<div
										class="font-weight-bold text-indigo-accent-4"
										v-if="response === 'found'"
									>{{ foundStoneObject.weightCt }}/P
									</div>
								</template>
							</v-text-field>
						</v-col>
					</v-row>
					<v-sheet height="10"/>
					<v-select
						variant="outlined"
						:label="$t('resource')"
						:items="resource"
						hide-details
						v-model="submitData.resource"
					></v-select>
					<!--</editor-fold>-->
				</v-sheet>
				<!--<editor-fold desc="Photo Upload">-->
				<div class="pa-4 pt-0 d-flex flex-column justify-start align-self-start ga-2">
					<v-alert
						border="end"
						density="compact"
						height="40"
						icon="mdi-tooltip-image-outline"
						variant="tonal"
						type="info"
					>
						រូបភាពរៀបតាមខ្នាត
					</v-alert>
					<UtilViewUpload
						:crop="true"
						@uploaded="uploadImg"
					/>
					<v-alert
						variant="tonal"
						density="compact"
						type="error"
						v-if="validateSubmit"
						border="end"
						:icon="iconError"
					>{{ msgError }}
					</v-alert>
				</div>
				<!--</editor-fold>-->
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="dialog=false"
				/>
				<v-spacer/>
				<v-btn
					:disabled="validateSubmit"
					rounded
					class="font-weight-bold"
					variant="tonal"
					color="primary"
					@click="inputIntoSet"
				>
					<div class="px-3">{{ $t('add') }}
						<v-icon icon="$plus"></v-icon>
					</div>
				</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>