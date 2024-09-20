<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item: any,
	stone: any,
}>()
const emit = defineEmits<{
	(event: 'close', res: any | null): void
}>();

const loading = ref(false);
const form = ref<boolean>()

const shapeMap = useState<any>('shapeMap')
const submitData = ref<any>(
	{
		entryId: prop.item.entryId,
		jewelryId: prop.item.jewelryId,
		
		stoneTypeId: prop.stone.stoneTypeId,
		shapeName: prop.stone.shapeName,
		
		length: prop.stone.length,
		width: prop.stone.width,
		
		weightCt: prop.stone.weightCt,
		quantity: prop.stone.quantity,
		weight: prop.stone.weight,
		
		photoUrl: null,
		note: null,
		stoneStatus: prop.stone.stoneStatus,
		
		isRemaining: true,
		stoneId: prop.stone.stoneId
	}
);
const uploadImage = (event: any) => {
	submitData.value.photoUrl = event;
};
const updateQty = () => {
	const perQtyWeight = (prop.stone.weight / prop.stone.quantity).toFixed(2)
	submitData.value.weight = submitData.value.quantity * perQtyWeight;
}
const onSubmit = async () => {
	loading.value = true;
	const res = await useEntry().upsertStone(submitData.value);
	if (res) {
		emit('close', res)
	}
	loading.value = false;
}

</script>

<template>
	<v-card width="390">
		<v-form v-model="form">
			<v-card-title class="text-body-2 d-flex flex-row align-center ga-2 bg-red-lighten-5">
				<v-icon icon="mdi-arrow-down-circle"></v-icon>
				{{ $t('return') + $t('stone') }}! <b>{{ item.jewelryCode }}</b>
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2 overflow-y-auto">
				<v-sheet
					border
					rounded
					class="d-flex flex-row justify-space-between align-center pa-2 px-5 bg-indigo-lighten-5"
				>
					<UtilImage
						:border="false"
						:width="40"
						:height="40"
						:src="shapeMap[stone.shapeName].avatarUrl"
					/>
					<LogicStoneType
						:id="stone.stoneTypeId"
						#="{typeName}"
					>
						<v-sheet
							min-width="50"
							class="bg-transparent"
						>{{ typeName }}
						</v-sheet>
					</LogicStoneType>
					<v-sheet
						min-width="70"
						class="bg-transparent"
					>
						<b>{{ stone.length }}</b>mm
						<span
							v-if="!shapeMap[stone.shapeName].isWidthEqual"
						>
							x {{ stone.width }}
						</span>
					</v-sheet>
					<v-sheet
						width="50"
						class="text-end bg-transparent"
					>
						<b :class="{'text-purple':stone.stoneStatus=== 'customer'}">
							{{
								$t(stone.stoneStatus)
							}}
						</b>
					</v-sheet>
				</v-sheet>
				<v-sheet class="py-3 d-flex flex-column ga-3">
					<div class="d-flex flex-row justify-center">
						<UtilViewUpload
							:crop="true"
							:width="200"
							:height="180"
							@uploaded="uploadImage"
						/>
					</div>
					<v-row
						dense
						no-gutters
						class="ga-2"
					>
						<v-col cols="6">
							<v-text-field
								active
								suffix="p"
								variant="outlined"
								type="number"
								hide-spin-buttons
								@focusin="$event.target.select()"
								:label="$t('quantity')"
								:rules="[
									v => !!v || 'ត្រូវបំពេញ',
									v => v <= stone.quantity || `មិនអាចធំជាងចំនួនផ្តល់ ${(stone.quantity)}`,
									v => v > 0 || 'ចំនួនត្រូវធំជាង 0'
								]"
								v-model="submitData.quantity"
								@update:model-value="updateQty"
							/>
						</v-col>
						<v-col>
							<v-text-field
								prepend-inner-icon="mdi-weight"
								active
								suffix="L"
								variant="outlined"
								type="number"
								hide-spin-buttons
								:label="$t('weight')"
								:rules="[
									v => !!v || 'ត្រូវបំពេញ',
									v => v <= stone.weight || `មិនអាចធំជាងទម្ងន់ផ្តល់ ${stone.weight}`,
									v => v > 0 || 'ទម្ងន់ត្រូវធំជាង 0'
								]"
								v-model="submitData.weight"
							/>
						</v-col>
					</v-row>
					<v-textarea
						:label="$t('note')"
						rows="2"
						variant="outlined"
						hide-details
						v-model="submitData.note"
					></v-textarea>
				</v-sheet>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<UtilBtnClose @close="emit('close', null)"/>
				<v-spacer/>
				<UtilBtnSubmit
					:disabled="!form || loading"
					@submit="onSubmit"
					:loading
				/>
			</v-card-actions>
		</v-form>
	</v-card>
</template>

<style scoped>

</style>