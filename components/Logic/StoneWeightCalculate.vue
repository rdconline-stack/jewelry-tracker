<script setup lang="ts">
import type {StoneItem} from "~/components/Entry/Accessory/StoneItem.vue";

withDefaults(defineProps<{
	title?: string,
	icon?: string

}>(), {
	title: $t('calculateStoneWeight'),
	icon: 'mdi-cached'
});
const emit = defineEmits(['calculated']);
const shapes = useState<any[]>('stoneShape');
const types = useState<any[]>('stoneTypes');
const sizeCharts = useState<any[]>('sizeChart');
const found = ref<any>()
const dialog = ref(false);
const activeDialog = () => {
	dialog.value = true;
};

const filteredByShape = computed<any[]>((): any[] => {
	if (stoneData.value.shape) {
		return sizeCharts.value.filter((item: any) => item.shapeName === stoneData.value.shape)
	}
	return sizeCharts.value;
});
const filteredByStoneType = computed<any[]>((): any[] => {
	if (stoneData.value.stoneTypeId) {
		return filteredByShape.value.filter((item: any) => item.typeId === stoneData.value.stoneTypeId)
	}
	return filteredByShape;
})
const findByLength = () => {
	debugger
	if (stoneData.value.length) {
		const find = filteredByStoneType.value.find((item: any) => item.length === stoneData.value.length);
		if (find) {
			found.value = find;
		}
	}

	console.log('lastFound', found.value)
}

const stoneData = ref<StoneItem>({
	length: 0,
	shape: null,
	stoneTypeId: null,
	quantity: 0,
	weightCT: 0,
	weightL: 0,
});
const resultComputed = computed(() => {
	const carat = 2.91;
	const weightL = 200;
	const quantity = 30;
	return {
		carat, weightL, quantity
	}
})

const submitCalculated = () => {
	// dialog.value = false;
	emit('calculated', stoneData.value)
	console.log('sizeCharts', sizeCharts.value)
}

</script>

<template>
	<slot :active="activeDialog"/>
	<v-dialog
		persistent
		width="650"
		v-model="dialog"
	>
		<v-card>
			<v-card-title class="text-body-2 d-flex ga-2 align-center">
				<v-icon :icon="icon"/>
				<span>{{ title }}</span>
			</v-card-title>
			<v-divider></v-divider>
			<v-card-text
				class="pa-2"
			>
				<v-row dense>
					<v-col cols="8">
						<div class="d-flex ga-2">
							<!--<editor-fold desc="Shape & StoneType">-->
							<v-sheet width="250">
								<v-select
									:label="$t('shape')"
									variant="outlined"
									item-title="shapeName"
									item-value="shapeName"
									:items="shapes"
									v-model="stoneData.shape"
								>
									<template #selection="{item}">
										<UtilImage
											:height="25"
											:width="25"
											:border="false"
											:aspect-ratio="1"
											:src="item.raw.avatarUrl"
										/>
										&nbsp;
										<span class="text-uppercase">{{ item.raw.shapeName }}</span>
									</template>
									<template #item="{item, props}">
										<v-list-item v-bind="props">
											<template #prepend>
												<UtilImage
													:border="false"
													:aspect-ratio="1"
													:src="item.raw.avatarUrl"
												/>
											</template>
											<template #title>
												<span class="text-uppercase">{{ item.raw.shapeName }}</span>
											</template>
										</v-list-item>
									</template>
								</v-select>
							</v-sheet>
							<v-select
								:disabled="!stoneData.shape"
								class="flex-fill"
								:label="$t('type')"
								variant="outlined"
								item-value="id"
								item-title="name"
								:items="types"
								v-model="stoneData.stoneTypeId"
							></v-select>
							<!--</editor-fold>-->
						</div>
						<div class="d-flex flex-row-reverse align-center ga-2">
							<!--<editor-fold desc="Input Data">-->
							<div class="d-flex flex-column">
								<v-text-field
									active
									:label="$t('weightCT')"
									variant="outlined"
									suffix="CT"
									type="number"
									v-model="stoneData.weightCT"
								></v-text-field>
								<v-text-field
									active
									:label="$t('quantity')"
									variant="outlined"
									suffix="P"
									type="number"
									v-model="stoneData.quantity"
								></v-text-field>
								<v-text-field
									active
									:label="$t('weightL')"
									variant="outlined"
									suffix="L"
									type="number"
									v-model="stoneData.weightL"
									hide-details
								></v-text-field>
							</div>
							<!--</editor-fold>-->
							<div>OR</div>
							<!--<editor-fold desc="Length">-->
							<div class="d-flex flex-column">
								<v-text-field
									active
									:label="$t('width')"
									variant="outlined"
									suffix="mm"
									type="number"
									v-model.number.lazy="stoneData.length"
									@update:model-value="findByLength"
								></v-text-field>
								<v-text-field
									active
									:label="$t('height')"
									variant="outlined"
									suffix="mm"
									hide-details
									type="number"
									v-model="stoneData.weightCT"
								></v-text-field>
							</div>
							<!--</editor-fold>-->
						</div>
					</v-col>
					<!--<editor-fold desc="Result">-->
					<v-col align="center" align-self="center">
						<div class=" d-flex flex-row align-center justify-space-between">
							<div>{{ $t('weightL') }}:</div>
							<v-chip variant="text" label tile>
								<template #prepend>
									{{ resultComputed.weightL }}
								</template>
								<template #append>
									<v-sheet width="25" class="text-end">L</v-sheet>
								</template>
							</v-chip>
						</div>
						<v-divider class="my-1"></v-divider>
						<div class="d-flex flex-row align-center justify-space-between">
							<div>{{ $t('weightCT') }}:</div>
							<v-chip variant="text" label tile>
								<template #prepend>
									{{ resultComputed.carat }}
								</template>
								<template #append>
									<v-sheet width="25" class="text-end">CT</v-sheet>
								</template>
							</v-chip>
						</div>
						<v-divider class="my-1"></v-divider>
						<div class="d-flex flex-row align-center justify-space-between">
							<div>{{ $t('quantity') }}:</div>
							<v-chip variant="text" label tile>
								<template #prepend>
									{{ resultComputed.quantity }}
								</template>
								<template #append>
									<v-sheet width="25" class="text-end">P</v-sheet>
								</template>
							</v-chip>
						</div>
					</v-col>
					<v-col>
						{{ filteredByStoneType }}
					</v-col>
					<!--</editor-fold>-->
				</v-row>
			</v-card-text>
			<v-divider></v-divider>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="dialog = false"
				/>
				<v-spacer></v-spacer>
				<v-btn
					variant="flat"
					color="success"
					:text="$t('calculate')"
					@click.exact="submitCalculated"
				/>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>