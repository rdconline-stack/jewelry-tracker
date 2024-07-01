<script setup lang="ts">
import type {StoneItem} from "~/components/Entry/Accessory/StoneItem.vue";
import {useToNumber} from "@vueuse/core";

const props = withDefaults(defineProps<{
	title?: string,
	icon?: string,
    stock?: boolean

}>(), {
	title: $t('calculateStoneWeight'),
	icon: 'mdi-cached',
    stock: false
});
const emit = defineEmits(['calculated']);
const shapes = useState<any[]>('stoneShape');
const types = useState<any[]>('stoneTypes');
const sizeCharts = useState<any[]>('sizeChart');
const stoneStocks = useState<any[]>('stoneStocks');
const availableStock = ref<any>({
    stoneId: null,
    quantity: 0
});
const foundToCompare = ref<any>()
const stoneData = ref<StoneItem>({
    stoneId: 0,
	length: 0,
	width: 0,
	shape: 'round',
	stoneTypeId: null,
	quantity: 0,
	weightCT: 0,
	weightL: 0,
	isWidthEqual: true
});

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
	return filteredByShape.value;
})
const filterAfterLength = computed<any[]>((): any[] => {
	if (stoneData.value.length) {
		return filteredByStoneType.value.filter((item: any) => item.length == stoneData.value.length)
	}
	return filteredByStoneType.value;
})
const updateShape = (event: any) => {
	stoneData.value.isWidthEqual = !!shapes.value.find((sh: any) => sh.shapeName === event)?.isWidthEqual;
	stoneData.value.shape = event;
	stoneData.value.stoneTypeId = null
	stoneData.value.length = 0;
	stoneData.value.width = 0;
	stoneData.value.quantity = 0;
	stoneData.value.weightL = 0;
	stoneData.value.weightCT = 0;
	foundToCompare.value = null
}
const updateStoneType = () => {
	stoneData.value.length = 0;
	stoneData.value.width = 0;
	stoneData.value.quantity = 0;
	stoneData.value.weightL = 0;
	stoneData.value.weightCT = 0;
	foundToCompare.value = null
}
const findByLength = () => {
	stoneData.value.width = 0;
    const findWidth = stoneData.value.isWidthEqual ? stoneData.value.length : stoneData.value.width;
    if(props.stock) {
        const foundStock = (stoneStocks.value || [])
                .find((item: any) => {
                    return (item.typeId === stoneData.value.stoneTypeId) && (item.length == stoneData.value.length && item.width == findWidth)
                })
            || {id: null, quantity: 0};
        availableStock.value = {...foundStock, stoneId: foundStock.id};
        stoneData.value.stoneId = availableStock.value.stoneId;
    }
	if (stoneData.value.length && stoneData.value.isWidthEqual) {
		const found = filteredByStoneType.value.find((item: any) => item.length == stoneData.value.length);
		if (found) {
			foundToCompare.value = found;
			stoneData.value.quantity = 1;
			stoneData.value.weightL = foundToCompare.value.weightL;
			stoneData.value.weightCT = foundToCompare.value.weightCt;
		} else if (!found) {
			foundToCompare.value = null
			stoneData.value.quantity = 0;
			stoneData.value.weightL = 0;
			stoneData.value.weightCT = 0
		}
	} else {
		foundToCompare.value = null
	}
}
const findByWidth = () => {
    const findWidth = stoneData.value.isWidthEqual ? stoneData.value.length : stoneData.value.width;
    if(props.stock) {
        const foundStock = (stoneStocks.value || [])
                .find((item: any) => {
                    return (item.typeId === stoneData.value.stoneTypeId) &&
                        (item.length == stoneData.value.length && item.width == findWidth)
                })
            || {id: null, quantity: 0};
        availableStock.value = {...foundStock, stoneId: foundStock.id};
        stoneData.value.stoneId = availableStock.value.stoneId;
    }
	if (stoneData.value.width) {
		const found = filterAfterLength.value.find((item: any) => item.width == stoneData.value.width);
		if (found) {
			foundToCompare.value = found;
			stoneData.value.quantity = 1;
			stoneData.value.weightL = foundToCompare.value.weightL;
			stoneData.value.weightCT = foundToCompare.value.weightCt;
		} else if (!found) {
			foundToCompare.value = null
			stoneData.value.quantity = 0;
			stoneData.value.weightL = 0;
			stoneData.value.weightCT = 0
		}
	}
}

const updateWeightCT = () => {
	if (foundToCompare.value) {
		stoneData.value.quantity = Number((stoneData.value.weightCT / foundToCompare.value.weightCt).toFixed(0));
		stoneData.value.weightL = Number((stoneData.value.weightCT * foundToCompare.value.weightL / foundToCompare.value.weightCt).toFixed(2));
	} else {
		stoneData.value.weightL = Number((stoneData.value.weightCT * 26.666 / 5).toFixed(2))
	}
}
const updateQuantity = () => {
	if (foundToCompare.value) {
		stoneData.value.weightCT = Number((stoneData.value.quantity * foundToCompare.value.weightCt).toFixed(2));
		stoneData.value.weightL = Number((stoneData.value.quantity * foundToCompare.value.weightL).toFixed(2));
	}
}
const updateWeightL = () => {
	if (foundToCompare.value) {
		stoneData.value.weightCT = Number((stoneData.value.weightL * foundToCompare.value.weightCt / foundToCompare.value.weightL).toFixed(2));
		stoneData.value.quantity = Number((stoneData.value.weightL / foundToCompare.value.weightL).toFixed(0));
	} else {
		stoneData.value.weightCT = Number((stoneData.value.weightL * 5 / 26.666).toFixed(2));
	}
}

const validateWidthInput = computed(() => {
	return (stoneData.value.isWidthEqual || !stoneData.value.stoneTypeId);
})
const submitCalculated = () => {
	emit('calculated', {
        ...availableStock.value,
        ...stoneData.value
    })
}
onMounted(() => {
    if(props.stock) {
        useStone().listStock(true);
    }
})
</script>

<template>
	<v-card elevation="0" class="border-e border-b">
		<v-card-title class="text-body-2 d-flex ga-2 align-center">
			<v-icon :icon="icon"/>
			<span>{{ title }}</span>
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text
			class="pa-3"
		>
			<div class="d-flex ga-2">
				<!--<editor-fold desc="Shape & StoneType">-->
				<v-sheet width="250">
					<v-select
						:label="$t('shape')"
						variant="outlined"
						item-title="shapeName"
						item-value="shapeName"
						autofocus
						:items="shapes"
						v-model="stoneData.shape"
						@update:model-value="updateShape"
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
				<v-sheet width="200">
					<v-select
						:disabled="!stoneData.shape"
						class="flex-fill"
						:label="$t('type')"
						variant="outlined"
						item-value="id"
						item-title="name"
						:items="types"
						v-model="stoneData.stoneTypeId"
						@update:model-value="updateStoneType"
					></v-select>
				</v-sheet>
				<!--</editor-fold>-->
			</div>
			<div class="d-flex flex-row-reverse align-center ga-2">
				<!--<editor-fold desc="Input Data">-->
				<v-sheet width="180" class="d-flex flex-column">
					<v-text-field
						class="font-weight-bold text-indigo-darken-3"
						active
						:label="$t('quantity')"
						variant="outlined"
						suffix="P"
						type="number"
						v-model="stoneData.quantity"
                        :rules="[
                            v => (!!v && v > 0) || $t('required'),
                            v => (!stock || useToNumber(v).value <= availableStock.quantity ) || ` <= ${availableStock.quantity}`,
                        ]"
						@update:model-value="updateQuantity"
						@focusin="$event.target.select()"
					>
                        <template #append v-if="stock">
                            <v-sheet class="text-caption" width="50">
                                {{$t('stock')}}
                                <b>{{useUtil().numberFormat(availableStock.quantity)}}</b>
                            </v-sheet>
                        </template>
                    </v-text-field>
					<v-text-field
						class="font-weight-bold text-orange-darken-3"
						active
						:label="$t('weightCT')"
						variant="outlined"
						suffix="CT"
						type="number"
						v-model="stoneData.weightCT"
						@update:model-value="updateWeightCT"
						@focusin="$event.target.select()"
					></v-text-field>
					<v-text-field
						class="font-weight-bold text-orange-darken-3"
						active
						:label="$t('weightL')"
						variant="outlined"
						suffix="L"
						type="number"
						v-model="stoneData.weightL"
						hide-details
						@update:model-value="updateWeightL"
						@focusin="$event.target.select()"
					></v-text-field>
				</v-sheet>
				<!--</editor-fold>-->
				<div class="text-h4">≈</div>
				<!--<editor-fold desc="Length">-->
				<div class="d-flex flex-column ga-4 align-center">
					<v-text-field
						:disabled="!stoneData.stoneTypeId"
						:label="$t('length')"
						variant="outlined"
						suffix="mm"
						type="number"
						hide-spin-buttons
						hide-details
						v-model="stoneData.length"
						@focusin="$event.target.select()"
						@update:model-value="findByLength"
					></v-text-field>
					<v-text-field
						:disabled="validateWidthInput"
						active
						:label="$t('height')"
						variant="outlined"
						suffix="mm"
						hide-details
						type="number"
						v-model="stoneData.width"
						@focusin="$event.target.select()"
						@update:model-value="findByWidth"
					></v-text-field>
					<div>
						<v-chip
							v-if="!foundToCompare"
							color="red"
							label
							:text="$t('noData')"
							prepend-icon="mdi-close-circle-outline"
						/>
						<v-chip
							v-else
							color="success"
							label
							:text="$t('found')"
							prepend-icon="mdi-check-circle-outline"
						/>
					</div>
				</div>
				<!--</editor-fold>-->
			</div>
			<!--<editor-fold desc="Result">-->
			<!--				<v-col align="center" align-self="center">-->
			<!--					<div class="d-flex flex-row align-center justify-space-between">-->
			<!--						<div>{{ $t('quantity') }}:</div>-->
			<!--						<v-chip variant="text" label tile>-->
			<!--							<template #prepend>-->
			<!--								{{ stoneData.quantity }}-->
			<!--							</template>-->
			<!--							<template #append>-->
			<!--								<v-sheet width="25" class="text-end">P</v-sheet>-->
			<!--							</template>-->
			<!--						</v-chip>-->
			<!--					</div>-->
			<!--					<v-divider class="my-1"/>-->
			<!--					<div class="d-flex flex-row align-center justify-space-between">-->
			<!--						<div>{{ $t('weightCT') }}:</div>-->
			<!--						<v-chip variant="text" label tile>-->
			<!--							<template #prepend>-->
			<!--								{{ stoneData.weightCT }}-->
			<!--							</template>-->
			<!--							<template #append>-->
			<!--								<v-sheet width="25" class="text-end">CT</v-sheet>-->
			<!--							</template>-->
			<!--						</v-chip>-->
			<!--					</div>-->
			<!--					<v-divider class="my-1"></v-divider>-->
			<!--					<div class=" d-flex flex-row align-center justify-space-between">-->
			<!--						<div>{{ $t('weightL') }}:</div>-->
			<!--						<v-chip variant="text" label tile>-->
			<!--							<template #prepend>-->
			<!--								{{ stoneData.weightL }}-->
			<!--							</template>-->
			<!--							<template #append>-->
			<!--								<v-sheet width="25" class="text-end">L</v-sheet>-->
			<!--							</template>-->
			<!--						</v-chip>-->
			<!--					</div>-->

			<!--				</v-col>-->
			<!--</editor-fold>-->
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				class="font-weight-bold"
				height="50"
				block
				variant="flat"
				color="indigo"
				:text="$t('pick')"
				:disabled="
                    !stoneData.shape ||
                    !stoneData.stoneTypeId ||
                    stoneData.length === 0 ||
                    stoneData.weightL === 0 ||
                    (stock && stoneData.quantity > availableStock.quantity )
                "
				@click.exact="submitCalculated"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>