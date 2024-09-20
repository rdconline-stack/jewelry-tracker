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
const shapeMap = useState<any>('shapeMap');
const stoneTypeMap = useState<any>('stoneMap');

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
const stoneItem = ref<any>({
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

const checkStock = computed(() => (stoneItem.value.stoneStatus === 'stock'));

const onSelected = (event: any) => {
	stoneItem.value.width = event.width
	stoneItem.value.length = event.length
	stoneItem.value.quantity = event.quantity
	stoneItem.value.stoneId = event.stoneId
	stoneItem.value.stoneTypeId = event.stoneTypeId
	stoneItem.value.weightL = event.weightL
	stoneItem.value.weightCT = event.weightCT
	stoneItem.value.shape = event.shape;
	stoneItem.value.isWidthEqual = event.isWidthEqual;
	
	listStone.value.push({
		...stoneItem.value
	})
	if (stoneItem.value) {
		stoneItem.value.stoneStatus = null
	}
}
const onRemove = (i: number) => {
	listStone.value.splice(i, 1)
}


const mapByField = (fieldName: string) => useArrayMap(listStone.value, (item: any) => parseFloat(item[fieldName])).value;
const total = computed(() => {
	const quantity = ref<number>(0);
	const weightCT = ref<number>(0);
	const weightL = ref<number>(0);
	if (listStone.value && listStone.value.length > 0) {
		quantity.value = mapByField('quantity').reduce((prev, next) => prev + next, 0);
		weightCT.value = Number(mapByField('weightCT').reduce((prev, next) => prev + next, 0).toFixed(1));
		weightL.value = Number(mapByField('weightL').reduce((prev, next) => prev + next, 0).toFixed(1));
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
	await useStone().exportStock(exportData);
}

const onSubmit = async () => {
	loading.value = true;
	if (submit.value.stoneStatus === 'stock') {
		await exportStock()
	}
	let res = null
	for (let item of listStone.value) {
		submit.value.stoneStatus = item.stoneStatus;
		submit.value.photoUrl = item.photoUrl;
		submit.value.note = item.note;
		submit.value.shapeName = item.shape;
		submit.value.length = item.length;
		submit.value.width = item.width;
		submit.value.quantity = item.quantity;
		submit.value.weight = item.weightL;
		submit.value.weightCt = item.weightCT;
		submit.value.stoneTypeId = item.stoneTypeId;
		res = await useEntry().upsertStone(submit.value);
	}
	if (res) {
		emit('close', res);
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
			<div class="d-flex flex-row ga-1">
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
						>
							<template #label>
								<b class="text-indigo-accent-4 font-weight-bold text-body-2 ">{{
										$t('stoneOfCustomer')
									}}</b>
								(
								<v-icon
									size="small"
									color="indigo"
									icon="mdi-account-file-outline"
								/>
								)
							</template>
						</v-radio>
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
					:stock="checkStock"
					@calculated="onSelected"
				/>
				<div class="border-s border-e border-b rounded">
					<div class="pa-3 text-body-2 border-t text-end d-flex flex-row justify-space-between">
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
					<v-divider/>
					<v-list
						width="600"
						height="300"
						class="pa-0 overflow-y-auto"
					>
						
						<v-list-item
							v-if="listStone.length == 0"
						>
							<UtilEmpty
								:text="$t('noData')"
							/>
						</v-list-item>
						<template v-if="listStone.length > 0">
							<v-list-item
								class="border-b px-2 text-body-2"
								v-for="(item, index) in listStone"
								:key="index"
							>
								<v-row
									no-gutters
									dense
									align="center"
									justify="space-between"
									class="text-body-2 ga-1"
								>
									<v-col cols="3">
										<div class="d-flex flex-row justify-space-between align-center ga-1">
											<b>{{ index + 1 }}.</b>
											<UtilImage
												v-if="item.shape"
												:width="20"
												:height="20"
												:aspect-ratio="1"
												:border="false"
												:src="shapeMap[item.shape].avatarUrl"
											/>
											<v-spacer/>
											<div class="d-flex flex-column align-end ga-1">
												<div class="d-flex flex-row ga-1">
													<b>{{ item.length }}</b>mm
													<span v-if="!item.isWidthEqual">&nbsp;x{{ item.width }}</span>
												</div>
												<div class="d-flex flex-row ga-1"><span
													v-if="item.stoneTypeId"
												>{{ stoneTypeMap[item.stoneTypeId].name }}</span>
													<b
														class="text-caption font-weight-bold"
														v-if="item.stoneStatus"
														:class="{'text-purple':item.stoneStatus=== 'customer'}"
													>
														{{
															$t(item.stoneStatus)
														}}
													</b></div>
											</div>
										</div>
									</v-col>
									<v-col
										cols="3"
										align="end"
									>
										<div class="d-flex align-center justify-end ga-1">
											<v-icon icon="mdi-weight-gram"/>
											<span
												v-if="item.weightL"
											>
												:(<b class="text-indigo-accent-4">{{ formatNumber(item.weightL) }}</b> l
											</span> ≈
											<b
												v-if="item.weightCT"
												class="text-indigo-accent-4"
											>
												{{ formatNumber(item.weightCT) }}
											</b> ct)
										</div>
									</v-col>
									<v-col
										align="end"
									>x <b class="text-indigo-accent-4">{{ item.quantity }}</b> p
									</v-col>
									<v-col>
										<div class="d-flex flex-row ga-1">
											<UtilImage
												:dialog="true"
												:border="false"
												:height="50"
												:width="50"
												:src="item.photoUrl || ''"
											/>
											<UtilNoteView
												:height="50"
												:note="item.note"
											/>
										</div>
									</v-col>
									<v-col
										cols="1"
										align="center"
									>
										<v-btn
											@click="onRemove(index)"
											icon="mdi-close"
											size="small"
											variant="text"
										/>
									</v-col>
								</v-row>
							</v-list-item>
						</template>
					</v-list>
				</div>
			</div>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', null)"/>
			<v-spacer/>
			<UtilBtnSubmit
				:loading
				:disabled="listStone.length === 0"
				@submit="onSubmit"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>