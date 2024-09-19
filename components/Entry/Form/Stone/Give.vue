<script
	setup
	lang="ts"
>
import {useArrayMap} from "@vueuse/core";
import type {StoneItem} from "~/components/Entry/Accessory/StoneItem.vue";

const prop = defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(event: 'close', res: any | null): void
}>();

const loading = ref(false);


const entryDetail = inject<any>('item');
const stones = ref<any[]>([]);
const submit = ref<any>(
	{
		entryId: prop.item.entryId,
		jewelryId: prop.item.jewelryId,
		
		stoneTypeId: null,
		shapeName: null,
		
		length: null,
		width: null,
		
		weightCt: null,
		quantity: null,
		weight: null,
		
		photoUrl: null,
		note: null,
		stoneStatus: null,
		
		isRemaining: false,
		stoneId: null
	}
);
const stoneItem = ref<StoneItem>({
	width: null,
	length: null,
	photoUrl: null,
	quantity: null,
	stoneId: null,
	weightL: null,
	stoneTypeId: null,
	shape: null,
	stoneStatus: null,
	weightCT: null,
	note: null,
	isWidthEqual: null,
});
const listStone = ref<StoneItem[]>([]);

const onSelected = (event: any) => {
	stoneItem.value.width = event.width
	listStone.value.push({
		...stoneItem.value
	})
}

const shapeMap = useState<any>('shapeMap');
const stoneTypeMap = useState<any>('stoneMap');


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
const uploadImage = (event: any) => {
	stoneItem.value.photoUrl = event;
};
const exportStock = async () => {
	const exportData: any = {
		exportType: 'SETTING',
		description: prop.item.jewelryCode,
		reference: entryDetail.entryNumber,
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
				reference: prop.item.jewelryCode,
				description: 'SETTING'
			}
		})
	}
	const res = await useStone().exportStock(exportData);
}


const onSubmit = async () => {
	loading.value = true;
	if (submit.value.stoneStatus === 'stock') {
	}
	for (let item of listStone.value) {
		submit.value.shapeName = item.shape;
		submit.value.length = item.length;
		submit.value.width = item.width;
		submit.value.quantity = item.quantity;
		submit.value.weight = item.weightL;
		submit.value.weightCt = item.weightCT;
		submit.value.stoneTypeId = item.stoneTypeId;
		await useEntry().upsertStone(submit.value);
	}
	
	loading.value = false;
}
onMounted(async () => {
	stones.value = (await useStone().list()).value;
})
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2 d-flex flex-row align-center ga-2 bg-indigo-lighten-4">
			<v-icon icon="mdi-arrow-up-circle"></v-icon>
			{{ $t('give') + $t('stone') }}!
			<b>{{ item.jewelryCode }}</b>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			<div class="d-flex flex-row">
				<!--<editor-fold desc="Photo and status">-->
				<v-sheet class="pa-2 d-flex flex-column justify-start ga-2 ">
					<UtilViewUpload
						:crop="true"
						:width="200"
						:height="180"
						:init-view="useImageUrl(stoneItem.photoUrl || '', 200, 0)"
						@uploaded="uploadImage"
					/>
					
					<v-radio-group
						class="border rounded"
						height="auto"
						hide-details
						hide-spin-buttons
						v-model="stoneItem.stoneStatus"
						color="indigo"
						
						true-icon="mdi-checkbox-marked-circle-outline"
					>
						<div class="bg-deep-orange-accent-1 rounded text-body-2 pa-2">
							{{ $t('resource') }}
						</div>
						<v-radio
							value="stock"
							:label="$t('stockReduction')"
						></v-radio>
						<v-radio
							value="customer"
							:label="$t('stoneOfCustomer')"
						></v-radio>
						<v-divider/>
						<v-radio
							value="other"
							:label="$t('others')"
						></v-radio>
					</v-radio-group>
					<div>
						<v-textarea
							:label="$t('note')"
							variant="outlined"
							rows="2"
							hide-details
							v-model="stoneItem.note"
						></v-textarea>
					</div>
				</v-sheet>
				<!--</editor-fold>-->
				<LogicStoneWeightCalculate
					:disabled="stoneItem.stoneStatus === null"
					:stock="stoneItem.stoneStatus === 'stock'"
					@calculated="onSelected"
				/>
				<div>
					<v-list
						width="550"
						height="400"
						v-if="listStone.length == 0"
					>
						<UtilEmpty
							:text="$t('noData')"
						/>
					</v-list>
					<v-list
						width="550"
						height="300"
						class="pa-0 overflow-y-auto"
						v-if="listStone.length > 0"
					>
						<v-list-item
							class="border-b px-2"
							v-for="(item, index) in listStone"
							:key="index"
						>
							{{ item }}
							<v-row
								dense
								align="center"
								justify="space-between"
							>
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
																<span
																	class="text-caption"
																	v-if="item.stoneTypeId"
																>{{ stoneTypeMap[item.stoneTypeId].name }}</span>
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
								<v-col
									cols="2"
									align="right"
								>
									≈
									<v-chip
										class=" text-indigo-darken-3"
										label
									>
										{{ item.quantity }} P
									</v-chip>
								</v-col>
								<v-col
									cols="2"
									align="right"
								>
									<v-chip
										class=" text-orange-darken-3"
										label
									>
										{{ item.weightCT }} CT
									</v-chip>
								</v-col>
								<v-col
									cols="2"
									align="right"
								>
									<v-chip
										class=" text-orange-darken-3"
										label
									>
										{{ item.weightL }} L
									</v-chip>
								</v-col>
								<v-col
									cols="1"
									align="right"
								>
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
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', null)"/>
			<v-spacer/>
			<UtilBtnSubmit
				@submit="onSubmit"
				:loading
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>