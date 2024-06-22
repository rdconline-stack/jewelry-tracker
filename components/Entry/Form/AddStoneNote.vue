<script setup lang="ts">
import type {StoneItem} from "~/components/Entry/Accessory/StoneItem.vue";

interface Props {
	isRemaining: boolean;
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
		isRemaining: false
	}
);
const stoneItem = ref<StoneItem>();
const listStone = ref<StoneItem[]>([]);
const shapeMap = useState<any>('shapeMap');
const stoneTypeMap = useState<any>('stoneMap')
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
})
const uploadImage = (event: any) => {
	submit.value.photoUrl = event;
}
const onSubmit = async () => {
	loading.value = true;
	let res = null;
	if (!props.isRemaining) {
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
	stones.value = (await useStone().list()).value;
	submit.value.isRemaining = props.isRemaining;
	submit.value.entryId = item.id;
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
			<v-sheet width="320">
				<template v-if="isRemaining">
					<v-select
						:label="$t('type')"
						variant="outlined"
						v-model="submit.stoneTypeId"
						item-title="name"
						item-value="id"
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
							class="font-weight-bold"
						>
							<template #append-inner>tl</template>
						</v-text-field>
					</div>
				</template>
				<div class="d-flex align-center justify-center">
					<UtilViewUpload
						:crop="true"
						:width="200"
						:height="160"
						@uploaded="uploadImage"
					/>
				</div>
				<br>
				<v-textarea
					:label="$t('remark')"
					variant="outlined"
					rows="2"
					hide-details
					v-model="submit.note"
				></v-textarea>
			</v-sheet>
			<v-card
				v-if="!isRemaining"
				width="650"
				border
				elevation="0"
			>
				<EntryAccessoryStoneItem #="{items, add , remove, totalCT, totalL, totalQuantity}">
					<v-card-title class="pa-0">
						<LogicStoneWeightCalculate
							#="{active}"
							@calculated="args => {
								stoneItem = args;
								if(stoneItem){
									add(stoneItem);
									listStone.push({...stoneItem})
								}
							}"
						>
							<v-btn
								block
								color="indigo"
								variant="tonal"
								@click="active"
								height="50"
								class="font-weight-bold"
								append-icon="mdi-diamond-stone"
							>{{ $t('calculate') + $t('stone') }}
							</v-btn>
						</LogicStoneWeightCalculate>
					</v-card-title>
					<v-list height="500" v-if="items.length == 0">
						<UtilEmpty
							:text="$t('noData')"
						/>
					</v-list>
					<v-list height="500" class="pa-0 overflow-y-auto" v-if="items.length > 0">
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
								<v-col
									cols="2" align="right">
									<v-chip
										class="font-weight-bold"
										label
									>
										{{ item.quantity }} P
									</v-chip>
								</v-col>
								<v-col cols="2" align="right">
									<v-chip
										class="font-weight-bold"
										label
									>
										{{ item.weightL }} L
									</v-chip>
								</v-col>
								<v-col cols="2" align="right">
									<v-chip
										class="font-weight-bold"
										label
									>
										{{ item.weightCT }} CT
									</v-chip>
								</v-col>
								<v-col cols="1" align="right">
									<v-btn
										@click="()=> {
											remove(index);
											listStone.splice(index , 1);
										}"
										icon="mdi-close" size="small" variant="text"></v-btn>
								</v-col>
							</v-row>
						</v-list-item>
					</v-list>
					<div class="pa-2 border-t text-end">
<!--						{{$t('weightL')}}: {{ totalL.toFixed(2) || 0 }} L-->
<!--						{{$t('weightCT')}}: {{ totalCT.toFixed(2) || 0 }} CT-->
<!--						{{$t('quantity')}}: {{ totalQuantity.toFixed(0) || 0 }} P-->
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