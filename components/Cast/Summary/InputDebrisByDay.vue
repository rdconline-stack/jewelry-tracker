<script
	setup
	lang="ts"
>

const prop = defineProps<{
	event: any
}>();
const emit = defineEmits<{
	(e: 'submit', res: any): void;
}>()

const materials = useState<any[]>('materials');

const form = ref<boolean>();

const submitData = ref({
	id: prop.event.id,
	castWeightDebrisAfterBurned: prop.event.burned.weightDebris,
	materialCodeAfterBurned: prop.event.burned.materialCode,
	netAfterBurned: prop.event.burned.netLevel,
	photoUrls: null,
	note: prop.event.burned.note,
})

const {data, status} = await useLazyAsyncData(`castByDay`, () => useCast().listCast({
	dateFilter: 'cast_date',
	startDate: useDateFormat(prop.event.start, 'YYYY-MM-DD').value,
	endDate: useDateFormat(prop.event.end, 'YYYY-MM-DD').value,
	limit: prop.event.count.entryCount
}))


const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('cst'),
		key: 'remark',
		width: 120,
		sortable: false,
	},
	{
		title: $t('netLevel'),
		key: 'netLevel',
		sortable: false,
		align: 'center',
		width: 120
	},
	{
		title: $t('netLevel') + $t('actual'),
		key: 'actualNetLevel',
		sortable: false,
		align: 'center',
		width: 120,
	},
	{
		title: $t('debris'),
		key: 'weightDebris',
		sortable: false,
		align: 'end',
		width: 120,
	}
]
const uploaded = (event: any) => {
	submitData.value.photoUrls = event;
}

const loading = ref(false);
const onSubmit = async () => {
	loading.value = true;
	const res = await useCast().modifyAfterBurnWeightDebris(submitData.value);
	if (res) {
		emit('submit', res);
	}
	loading.value = false;
}
const photoView = computed(() => {
	if (prop.event.burned.photoUrls) {
		return prop.event.burned.photoUrls.split(';').filter((p: string) => p).reverse();
	}
	return false
})
</script>

<template>
	<UtilDialogCard
		icon="gold"
		:title="`បញ្ជូលកម្ទេចពុម្ភសម្រាប់ថ្ងៃ ${useDateFormat(event.start, 'DD/MM/YYYY').value}`"
		class-name="pa-0"
	>
		<div class="d-flex flex-row">
			<v-data-table-virtual
				fixed-header
				hover
				:headers
				:items="data?.records"
				height="500"
				class="border-e"
				:loading="status=='pending'"
			>
				<template #loading>
					<UtilLoading/>
				</template>
				<template #item.remark="{item, value}">
					<div class="d-flex flex-column py-1 align-start">
						<v-chip
							color="primary"
							size="small"
							variant="flat"
						>{{ value }}
						</v-chip>
						<div>{{ item.entryNumber }}</div>
					</div>
				</template>
				<template #item.netLevel="{value,item}">
					<UtilMaterialView
						:code="item.materialCode"
						:level="value"
					/>
				</template>
				<template #item.actualNetLevel="{value}">
					<span>{{ formatNum(value, 'standard', 2) }}%</span>
				</template>
				<template #item.weightDebris="{value}">
					<span class="font-weight-bold text-primary">{{ formatNum(value) }}</span>
				</template>
				<template #bottom>
					<v-divider/>
					<div class="d-flex flex-row align-center pa-2 ga-2">
						<v-spacer/>
						<div>{{ $t('total') + $t('debris') }}</div>
						<v-chip
							prepend-icon="$debris"
							color="primary"
							class="font-weight-bold"
						>: <span class="pl-2">{{ formatNum(data?.summary.totalWeightDebris) }}</span>
						</v-chip>
					</div>
				</template>
			</v-data-table-virtual>
			<v-form v-model="form">
				<div
					class="pa-1"
				>
					<div class="d-flex flex-row justify-center">
						<UtilViewUpload
							:init-view="photoView ? useImageUrl(photoView[0], 200, 200): undefined"
							@uploaded="uploaded"
						/>
					</div>
					<div class="d-flex flex-row ga-2 pt-4 px-2">
						<div>
							<v-select
								:label="$t('material')"
								width="200"
								:items="materials"
								item-value="code"
								v-model="submitData.materialCodeAfterBurned"
								clearable
								:rules="[
									v => !!v || $t('needToFill')
								]"
							></v-select>
						</div>
						<div>
							<v-text-field
								width="160"
								suffix="%"
								:label="$t('netLevel')"
								type="number"
								reverse
								hide-spin-buttons
								v-model="submitData.netAfterBurned"
								:rules="[
									v => !!v || $t('needToFill'),
									v => v>0 || $t('atLeast') + '1',
									v => v<=100 || $t('cannotBiggerThan') + '100'
								]"
							/>
						</div>
					</div>
					<div class="px-2 py-2">
						<v-text-field
							:label="$t('weight')"
							reverse
							type="number"
							:rules="[
								v => !!v || $t('needToFill'),
								v => v>0 || $t('atLeast') + '1',
							]"
							v-model="submitData.castWeightDebrisAfterBurned"
							hide-spin-buttons
						></v-text-field>
					</div>
					<div class="px-2">
						<v-textarea
							:label="$t('description')"
							rows="2"
							v-model="submitData.note"
						/>
					</div>
				</div>
			</v-form>
		</div>
		<template #submit>
			<v-btn
				:disabled="!form"
				variant="flat"
				:loading
				text="submit"
				append-icon="$submit"
				@click="onSubmit"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>