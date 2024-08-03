<script setup lang="ts">
import type {StoneItem} from "~/components/Entry/Accessory/StoneItem.vue";
import {useArrayMap, useToNumber} from "@vueuse/core";

interface Props {
	isRemaining: boolean;
    selectedItem: any
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const item = inject<any>('item');
const color = inject<any>('colors');
const loading = ref(false);
const stones = ref<any[]>([]);
const submit = ref<any>(
	{
		entryId: null,
		stoneTypeId: null,
		shapeName: null,
		length: null,
		width: null,
		weightCt: null,
		photoUrl: null,
		quantity: null,
		weight: null,
		note: null,
		isRemaining: false,
		jewelryId: null,
        stoneStatus: 'stock',
        stoneId: null
	}
);
const stoneItem = ref<StoneItem>();
const listStone = ref<StoneItem[]>([]);
const entryDetails = ref<any[]>();
const shapeMap = useState<any>('shapeMap');
const stoneTypeMap = useState<any>('stoneMap');

const sizeNumberRule = [
	(v: number) => !v || v >= 0 || `${$t('needBiggerThan')} 0`,
	(v: number) => v < 20 || `${$t('cannotBiggerThan')} 20`
];
const validateForm = computed(() => {
	switch (props.isRemaining) {
		case true : {
			if (submit.value.stoneTypeId === null
				|| submit.value.weight === null
				|| submit.value.weight === 0
			) {
				return true;
			}
			break;
		}
		case false: {
			if (listStone.value.length === 0) {
				return true;
			}
			break;
		}
	}
	return false;
});
const validateInput = computed(() => {
	if (submit.value.stoneTypeId === null) {
		return true;
	}
});
const mapByField = (fieldName: string) => useArrayMap(listStone.value, (item: any) => parseFloat(item[fieldName])).value;
const total = computed(() => {
	const quantity = ref<number>(0);
	const weightCT = ref<number>(0);
	const weightL = ref<number>(0);
	if (listStone.value && listStone.value.length > 0) {
		quantity.value = mapByField('quantity').reduce((prev, next) => prev + next, 0);
		weightCT.value = Number(mapByField('weightCT').reduce((prev, next) => prev + next, 0).toFixed(2));
		weightL.value = Number(mapByField('weightL').reduce((prev, next) => prev + next, 0).toFixed(2));
	}
	return {
		quantity,
		weightCT,
		weightL,
	}
});
const detailByEntryId = async () => {
	if (item) {
		const res = await useEntry().detail({entryId: item.id})
		if (res) {
			entryDetails.value = res;
		}
	}
}
const uploadImage = (event: any) => {
	submit.value.photoUrl = event;
};
const onSubmit = async () => {
	loading.value = true;
	let res = null;
	if (!props.isRemaining) {
        if (submit.value.stoneStatus === 'stock') {
            const jewelryCode = (submit.value.jewelryId ? (entryDetails.value || []).find((dt: any) => dt.jewelryId === submit.value.jewelryId).jewelryCode : null);
            const exportStock = {
                exportType: 'SETTING',
                description: jewelryCode,
                reference: item.entryNumber,
                photoUrl: submit.value.photoUrl,
                details: listStone.value.map((ls: any) => {
                    return {
                        code: ls.code,
                        typeId: ls.typeId,
                        shapeId: ls.shapeId,
                        color: ls.color,
                        colorCode: ls.colorCode,
                        length: ls.length,
                        width: ls.width,
                        depth: ls.depth,
                        stoneId: ls.stoneId,
                        weight: ls.weightL,
                        quantity: ls.quantity,
                        reference: jewelryCode,
                        description: 'SETTING'
                    }
                })
            };
            const stockRes = await useStone().exportStock(exportStock);
            if(!stockRes) {
                loading.value = false
                useStone().listStock(true);
                return ;
            }
        }
		for (let item of listStone.value) {
			submit.value.shapeName = item.shape;
			submit.value.length = item.length;
			submit.value.width = item.width;
			submit.value.quantity = item.quantity;
			submit.value.weight = item.weightL;
			submit.value.weightCt = item.weightCT;
			submit.value.stoneTypeId = item.stoneTypeId;
			res = await useEntry().upsertStone(submit.value);
		}
	} else {
		res = await useEntry().upsertStone(submit.value);
	}
	if (res) {
		emit('close', res);
	}
	loading.value = false
}
onMounted(async () => {
	await detailByEntryId();
	stones.value = (await useStone().list()).value;
	submit.value.isRemaining = props.isRemaining;
	submit.value.entryId = item.id;
    if(props.selectedItem) {
        submit.value.photoUrl = props.selectedItem.photoUrl;
        submit.value.stoneTypeId = props.selectedItem.stoneTypeId;
        submit.value.shapeName = props.selectedItem.shapeName;
        submit.value.width = props.selectedItem.width;
        submit.value.weight = props.selectedItem.weight;
        submit.value.weightCt = props.selectedItem.weightCt;
        submit.value.length = props.selectedItem.length;
        submit.value.quantity = props.selectedItem.quantity;
        submit.value.jewelryId = props.selectedItem.jewelryId;
        submit.value.stoneStatus = props.selectedItem.stoneStatus;
        submit.value.stoneId = props.selectedItem.stoneId;
        submit.value.note = props.selectedItem.note;
    }
})
</script>

<template>
	<v-card min-width="320">
		<v-card-title
			class="text-body-2 font-weight-bold"
			v-text="(isRemaining ? $t('return') : $t('give')) + ' ' + $t('stone')"
			:class="isRemaining ? `bg-${color.remainStone}`:`bg-${color.addStone}`"
		></v-card-title>
		<v-divider></v-divider>
		<v-card-text
			class="pa-3 ga-3 d-flex flex-row"
		>
            <v-sheet>
                <template v-if="isRemaining">
                    <v-select
                        :label="$t('type')"
                        variant="outlined"
                        v-model="submit.stoneTypeId"
                        item-title="name"
                        item-value="id"
                        readonly
                        :items="stones"
                    ></v-select>
                    <div class="d-flex flex-row align-center ga-2 mb-2">
                        <v-text-field
                            :label="$t('size')"
                            variant="outlined"
                            type="number"
                            :readonly="validateInput"
                            :rules="sizeNumberRule"
                            hide-spin-buttons
                            readonly
                            v-model="submit.length"
                            class="font-weight-bold"
                        >
                            <template #append-inner>mm</template>
                        </v-text-field>
                        <v-text-field
                            :label="$t('weight')"
                            variant="outlined"
                            type="number"
                            hide-spin-buttons
                            v-model="submit.weight"
                            :disabled="validateInput"
                            readonly
                            class="font-weight-bold"
                        >
                            <template #append-inner>tl</template>
                        </v-text-field>
                    </div>
                    <div>
                        <v-select
                            variant="outlined"
                            :placeholder="$t('pick')+$t('jewelry')"
                            :items="entryDetails"
                            item-value="jewelryId"
                            item-title="jewelryCode"
                            v-model="submit.jewelryId"
                            readonly
                        ></v-select>
                    </div>
                    <div>
                        <v-text-field
                            class="font-weight-bold text-indigo-darken-3"
                            active
                            :label="$t('quantity')"
                            variant="outlined"
                            suffix="P"
                            type="number"
                            v-model="submit.quantity"
                            :rules="[
                            v => (!!v && v > 0) || $t('required'),
                            v => (useToNumber(v).value <= props.selectedItem?.quantity ) || ` <= ${props.selectedItem?.quantity}`,
                        ]"
                            @update:model-value="() => {
                                submit.weight = parseFloat((submit.quantity / props.selectedItem?.quantity * props.selectedItem.weight).toFixed(2))
                            }"
                            @focusin="$event.target.select()"
                        >
                            <template #append>
                                <v-sheet class="text-caption" width="50">
                                    {{$t('give')}}
                                    <b>{{useUtil().numberFormat(props.selectedItem?.quantity)}}</b>
                                </v-sheet>
                            </template>
                        </v-text-field>
                    </div>
                    <div>
                        <v-text-field
                            class="font-weight-bold text-indigo-darken-3"
                            active
                            :label="$t('weight')"
                            variant="outlined"
                            suffix="P"
                            type="number"
                            v-model="submit.weight"
                            :rules="[
                            v => (!!v && v > 0) || $t('required'),
                            v => (useToNumber(v).value <= props.selectedItem?.weight ) || ` <= ${props.selectedItem?.weight}`,
                        ]"
                            @update:model-value="() => {
                                submit.quantity = parseInt((submit.weight / props.selectedItem?.weight * props.selectedItem.quantity).toFixed(2))
                            }"
                            @focusin="$event.target.select()"
                        >
                            <template #append >
                                <v-sheet class="text-caption" width="50">
                                    {{$t('give')}}
                                    <b>{{useUtil().numberFormat(props.selectedItem?.weight)}}</b>
                                </v-sheet>
                            </template>
                        </v-text-field>
                    </div>
                </template>
            </v-sheet>
			<v-sheet width="320">

				<div class="d-flex align-center justify-center">
					<UtilViewUpload
						:crop="true"
						:width="200"
						:height="160"
                        :init-view="useImageUrl(submit.photoUrl, 200, 0)"
						@uploaded="uploadImage"
					/>
				</div>
                <v-card class="my-5">
                    <v-card-title class="bg-indigo-accent-1 text-subtitle-1">{{$t('stoneStatus')}}</v-card-title>
                    <v-radio-group v-model="submit.stoneStatus" :readonly="!!selectedItem">
                        <v-radio value="stock" :label="$t('stockReduction')"></v-radio>
                        <v-radio value="customer" :label="$t('stoneOfCustomer')"></v-radio>
                        <v-radio value="other" :label="$t('others')"></v-radio>
                    </v-radio-group>
                </v-card>
				<div>
                    <v-textarea
                        :label="$t('note')"
                        variant="outlined"
                        rows="2"
                        hide-details
                        v-model="submit.note"
                    ></v-textarea>
                </div>
			</v-sheet>
			<v-card
				v-if="!isRemaining"
				min-width="650"
				border
				elevation="0"
			>
				<EntryAccessoryStoneItem
					#="{items, add , remove}"
				>
					<div class="d-flex flex-row">
						<LogicStoneWeightCalculate
                            :stock="submit.stoneStatus === 'stock'"
							@calculated="args => {
								stoneItem = args;
								if(stoneItem){
									add(stoneItem);
									listStone.push({...stoneItem})
								}
							}"
						/>
						<div>
							<div class="pa-2 bg-red-lighten-5">
								<EntryFormSelectJewelry
                                    :items="(entryDetails || [])"
                                    v-model="submit.jewelryId"
                                />
							</div>
							<v-list width="550" height="400" v-if="items.length == 0">
								<UtilEmpty
									:text="$t('noData')"
								/>
							</v-list>
							<v-list width="550" height="400" class="pa-0 overflow-y-auto" v-if="items.length > 0">
								<v-list-item
									class="border-b px-2"
									v-for="(item, index) in items"
									:key="index"
								>
									<v-row dense align="center" justify="space-between">
										<v-col cols="2">
											<div class="d-flex flex-row align-center ga-2">
												<span>{{ index + 1 }}.</span>
												<UtilImage
													v-if="item.shape"
													:width="40"
													:height="40"
													:aspect-ratio="1"
													:border="false"
													:src="shapeMap[item.shape].avatarUrl"
												/>
											</div>
										</v-col>
										<v-col>
									<span class="text-caption"
										  v-if="item.stoneTypeId">{{ stoneTypeMap[item.stoneTypeId].name }}</span>
										</v-col>
										<v-col
											class="text-caption"
											cols="2"
											align="right"
										>
											<v-chip
												size="small"
											>
												{{ item.length }}
												<span v-if="!item.isWidthEqual">&nbsp;x{{ item.width }}</span>
												mm
											</v-chip>
										</v-col>
										<v-col cols="2" align="right">
											≈
											<v-chip
												class=" text-indigo-darken-3"
												label
											>
												{{ item.quantity }} P
											</v-chip>
										</v-col>
										<v-col cols="2" align="right">
											<v-chip
												class=" text-orange-darken-3"
												label
											>
												{{ item.weightCT }} CT
											</v-chip>
										</v-col>
										<v-col cols="2" align="right">
											<v-chip
												class=" text-orange-darken-3"
												label
											>
												{{ item.weightL }} L
											</v-chip>
										</v-col>
										<v-col cols="1" align="right">
											<v-btn
												@click="()=> {
													remove(index);
													listStone.splice(index , 1);
												}"
												icon="mdi-close"
												size="small"
												variant="text"
											/>
										</v-col>
									</v-row>
								</v-list-item>
							</v-list>
							<div class="pa-4 border-t text-end d-flex flex-row justify-space-between">
								<div class="font-weight-bold">{{ $t('total') + $t('use') }}:</div>
								<div>{{ $t('quantity') }}:
									<strong class="text-indigo-darken-3">
										{{ total.quantity.value }} P</strong> ,
									{{ $t('weightCT') }}:
									<strong class="text-orange-darken-3">
										{{ total.weightCT.value }} CT
									</strong> ,
									{{ $t('weightL') }}:
									<strong class="text-orange-darken-3">
										{{ total.weightL.value }} L
									</strong>
								</div>
							</div>
						</div>
					</div>
				</EntryAccessoryStoneItem>
			</v-card>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				variant="text"
				color="error"
				@click="emit('close', null)"
			></v-btn>
			<v-spacer></v-spacer>
			<v-btn
				:disabled="validateForm"
				variant="flat"
				color="indigo"
				:text="$t('submit')"
				:loading="loading"
				@click="onSubmit"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>