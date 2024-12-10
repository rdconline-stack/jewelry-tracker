<script
	setup
	lang="tsx"
>


const types = ref<any[]>([
	{
		value: 'type',
		icon: 'mdi-ring',
		key: 'jewelry_category_id'
	},
	{
		value: 'grade',
		icon: 'mdi-ruler-square',
		key: 'jewelry_grade',
	},
	{
		value: 'entry',
		icon: 'mdi-list-box-outline',
		key: 'entry_category_id'
	}
]);
const mapType = computed(() => {
	const mapT: any = {}
	types.value.forEach(t => {
		mapT[t.key] = t
	})
	return mapT
});
const route = useRoute();
const {currentRoute} = useRouter()

const height = ref(240)
const loading = ref(false);

const currentFormat = ref<'compact' | 'standard'>('standard')

const filter = ref<any>({
	status: 'closed',
	groupColumns: 'entry_category_id',
	dateFilter: 'closed_at',
	materialCode: 'K',
	isNet: false,
});

const headerComputed = computed(() => {
	const headers: any[] = [
		{
			title: $t('quantity') + $t('entry'),
			key: 'entryCount',
			align: 'end'
		},
		{
			title: $t('weight') + $t('jewelry'),
			key: 'weightInit',
			align: 'end'
		},
		{
			title: $t('weightSpare'),
			key: 'weightSpare',
			align: 'end'
		},
		{
			title: $t('weightJeweller'),
			key: 'weightJeweller',
			align: 'end'
		},
		{
			title: $t('weight') + $t('return'),
			key: 'weightUpdate',
			align: 'end'
		},
		{
			title: $t('add') + $t('material'),
			key: 'weightAddedMaterial',
			align: 'end'
		},
		{
			title: $t('return') + $t('material'),
			key: 'weightRemainingMaterial',
			align: 'end'
		},
		{
			title: $t('add') + $t('stone'),
			key: 'weightAddedStone',
			align: 'end'
		},
		{
			title: $t('return') + $t('stone'),
			key: 'weightRemainingStone',
			align: 'end'
		}, {
			title: $t('debris'),
			key: 'weightRemainingMaterialAudit',
			align: 'end'
		},
		{
			title: $t('loss'),
			key: 'weightLoss',
			align: 'end'
		},
		{
			title: $t('percent') + 'ធៀប',
			key: 'lossRemainingAuditPercent',
			align: 'end'
		},
	];
	return [{
		key: filter.value.groupColumns,
		width: 230,
		sortable: false,
		fixed: true,
	}].concat(headers);
})


const items = ref<any[]>();
const summary = ref<any>();
const castLoss = ref<any>({});
const fetchEntryLoss = async () => {
	loading.value = true;
	const data = await useReport().lossEntry(filter.value);
	if (data) {
		items.value = (data.records || []);
		summary.value = (data.summary || {});
	}
	loading.value = false;
}
const progress = (color: number) => {
	if (color < 5) {
		return 'success'
	} else if (color < 15) {
		return 'orange'
	} else if (color < 100) {
		return 'red'
	}
	return 'indigo'
}
const fetchCastLoss = async () => {
	loading.value = true;
	const {summary} = await useReport().lossCastDaily(filter.value);
	if (summary) {
		castLoss.value = summary;
		// items.value.push({
		// 	entryCategoryId: 0,
		// 	weightJeweller: summary.weightActual,
		// 	weightUpdate: (summary.weightJewelry + summary.weightRoot),
		// 	weightAddedMaterial: 0,
		// 	weightRemainingMaterial: 0,
		// 	weightAddedStone: 0,
		// 	weightRemainingStone: 0,
		// 	weightRemainingMaterialAudit: summary.castWeightDebris,
		// 	weightLoss: summary.weightRootLoss + summary.weightResultLoss + summary.weightShakeLoss,
		// 	lossRemainingAuditPercent: ((summary.weightRootLoss + summary.weightResultLoss + summary.weightShakeLoss) / summary.castWeightDebris)
		// })
	}
	loading.value = false;
	
	
}
const fetchData = async () => {
	await fetchEntryLoss();
	await fetchCastLoss();
}
watch(
	() => route.query || currentRoute.value.name === 'report-loss',
	async query => {
		filter.value = await {...filter.value, ...query};
		fetchData();
	}
)
</script>

<template>
	<client-only>
		<teleport to="#report-loss">
			<div class="d-flex flex-row ga-2">
				
				<v-btn-toggle
					border
					mandatory
					v-model="filter.dateFilter"
					@update:model-value="fetchData"
					color="primary"
					divided
				>
					<v-btn value="created_at">{{ $t('createdAt') }}
					</v-btn>
					<v-btn value="closable_at">{{ $t('receivedDate') }}</v-btn>
					<v-btn value="closed_at">{{ $t('closeDate') }}
					</v-btn>
				</v-btn-toggle>
				<v-sheet
					width="220"
				>
					<EntryUtilStatus
						v-model:status="filter.status"
						@update:model-value="fetchData"
					/>
				</v-sheet>
				<v-btn-toggle
					border
					mandatory
					v-model="filter.materialCode"
					@update:model-value="fetchData"
				>
					<v-btn
						value="K"
						color="orange"
					>K
					</v-btn>
					<v-btn value="S">S</v-btn>
				</v-btn-toggle>
				<v-checkbox
					label="24K"
					density="comfortable"
					hide-details
					v-model="filter.isNet"
					color="indigo"
					:class="{ 'text-indigo font-weight-bold': filter.isNet }"
					@update:model-value="fetchData"
				></v-checkbox>
				<v-btn-toggle
					selected-class="font-weight-bold bg-indigo"
					variant="elevated"
					border
					mandatory
					divided
					v-model="filter.groupColumns"
					@update:model-value="fetchData"
				>
					<v-btn
						v-for="type in types"
						:key="type.value"
						:prepend-icon="type.icon"
						:text="$t(type.value)"
						:value="type.key"
					/>
				</v-btn-toggle>
			</div>
		</teleport>
	</client-only>
	<div class="pa-1">
		<ReportDashboardElementCast v-model="filter.isNet"/>
	</div>
	<v-data-table
		:height="$vuetify.display.height - height"
		:headers="headerComputed"
		:items
		:loading
		hover
		fixed-header
		fixed-footer
		disabled-footer
	>
		<template #no-data>
			<UtilEmpty :text="$t('noData')"/>
		</template>
		<template #[`header.${filter.groupColumns}`]>
			<div class="d-flex ga-2">
				<v-icon :icon="mapType[filter.groupColumns].icon"/>
				<b>{{ $t(mapType[filter.groupColumns].value) }}</b>
			</div>
		</template>
		<template #[`item.${filter.groupColumns}`]="{ item }">
			<LogicJewelryCategory
				v-if="item.jewelryCategoryId"
				:id="item.jewelryCategoryId"
				#default="{ title }"
			>
				<b>{{ title }}</b>
			</LogicJewelryCategory>
			<LogicEntryCategory
				v-if="item.entryCategoryId"
				:id="item.entryCategoryId"
				#default="{ title }"
			><b>{{
					title
				}}</b>
			</LogicEntryCategory>
			<b v-if="item.jewelryGrade">{{ item.jewelryGrade }}</b>
		</template>
		<template #item.entryCount="{value}">
			<v-chip color="primary">x{{ value }}</v-chip>
		</template>
		<template #item.weightInit="{ value }">
			<ReportUtilWeight
				color="purple"
				:format="currentFormat"
				:weight="value"
			/>
		</template>
		<template #item.weightSpare="{ value }">
			<ReportUtilWeight
				color="purple"
				:format="currentFormat"
				:weight="value"
			/>
		</template>
		<template #item.weightJeweller="{ value }">
			<ReportUtilWeight
				color="black"
				:format="currentFormat"
				:weight="value"
			/>
		</template>
		<template #item.weightUpdate="{ value }">
			<ReportUtilWeight
				color="indigo"
				:format="currentFormat"
				:weight="value"
			/>
		</template>
		<template #item.weightAddedMaterial="{ value }">
			<ReportUtilWeight
				:format="currentFormat"
				:weight="value"
			/>
		</template>
		<template #item.weightRemainingMaterial="{ value }">
			<ReportUtilWeight
				:format="currentFormat"
				:weight="value"
			/>
		</template>
		<template #item.weightAddedStone="{ value }">
			<ReportUtilWeight
				:format="currentFormat"
				:weight="value"
			/>
		</template>
		<template #item.weightRemainingStone="{ value }">
			<ReportUtilWeight
				:fixed="2"
				:format="currentFormat"
				:weight="value"
			/>
		</template>
		<template #header.weightRemainingMaterialAudit="{ column, toggleSort }">
			<v-btn
				@click="toggleSort"
				icon="mdi-sort"
				variant="text"
			></v-btn>
			<v-chip
				color="purple"
				append-icon="mdi-dots-hexagon"
			>{{ column.title }}
			</v-chip>
		</template>
		<template #item.weightRemainingMaterialAudit="{ value, item }">
			<ReportUtilWeight
				color="purple"
				:format="currentFormat"
				:weight="value"
				:percent="item.remainingAuditPercent"
			/>
		</template>
		<template #header.weightLoss="{ column, toggleSort }">
			<v-btn
				@click="toggleSort"
				icon="mdi-sort"
				variant="text"
			></v-btn>
			<b class="text-red">{{ column.title }}</b>
		</template>
		<template #item.weightLoss="{ value, item }">
			<ReportUtilWeight
				color="black"
				:bold="true"
				:format="currentFormat"
				:weight="value"
				:percent="item.lossPercent"
			/>
		</template>
		<template #item.lossRemainingAuditPercent="{ value }">
			<div v-if="value">
				<v-icon
					v-if="value < 0 || value > 100"
					icon="mdi-alert-outline"
					color="red"
				/>
				<v-chip
					density="compact"
					variant="tonal"
					class="font-weight-bold text-caption"
					:color="progress(value)"
				>{{ formatNumber(value) }} %
				</v-chip>
			</div>
		</template>
		<template #tfoot>
			<tfoot>
			
			<tr v-if="summary">
				<td class="pa-0 ma-0 bg-indigo-lighten-5 font-weight-bold">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<div>{{ $t('total') }}:</div>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5 font-weight-bold">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<v-chip
							class="font-weight-bold"
							color="primary"
						>x{{ summary.entryCount }}
						</v-chip>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightJeweller"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightSpare"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightInit"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							color="indigo"
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightUpdate"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightAddedMaterial"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightRemainingMaterial"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightAddedStone"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightRemainingStone"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							color="purple"
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightRemainingMaterialAudit"
							:percent="summary.remainingAuditPercent"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<ReportUtilWeight
							class="font-weight-bold"
							:format="currentFormat"
							:weight="summary.weightLoss"
							:percent="summary.lossPercent"
							:bold="true"
						/>
					</v-sheet>
				</td>
				<td class="pa-0 ma-0 bg-indigo-lighten-5">
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<div v-if="summary.lossRemainingAuditPercent">
							<v-icon
								v-if="summary.lossRemainingAuditPercent < 0 || summary.lossRemainingAuditPercent > 100"
								icon="mdi-alert-outline"
								color="red"
							/>
							<v-chip
								density="compact"
								variant="tonal"
								class="font-weight-bold text-caption"
								:color="progress(summary.lossRemainingAuditPercent)"
							>{{
									formatNumber(summary.lossRemainingAuditPercent)
								}} %
							</v-chip>
						</div>
					</v-sheet>
				</td>
			</tr>
			<tr class="bg-green-lighten-5">
				<td
					align="right"
					colspan="2"
				>{{ $t('cast') }}
				</td>
				<td align="right">
					<ReportUtilWeight
						color="black"
						:format="currentFormat"
						:weight="castLoss?.weightActual"
					/>
					<span>{{ $t('actual') }}</span>
				</td>
				<td align="right">
					<div>
						<ReportUtilWeight
							color="black"
							:format="currentFormat"
							:weight="castLoss?.weightRoot"
						/>
						<span>{{ $t('root') }}</span>
					</div>
				</td>
				<td align="right">
					<div>
						<ReportUtilWeight
							color="primary"
							:format="currentFormat"
							:weight="castLoss?.weightJewelry"
						/>
						<span>{{ $t('jewelry') }}</span>
					</div>
				</td>
				<td colspan="5"></td>
				<td align="right">
					<ReportUtilWeight
						color="purple"
						:format="currentFormat"
						:weight="(castLoss?.castWeightDebris)"
					/>
					<v-chip
						density="compact"
						variant="tonal"
						class="font-weight-bold text-caption"
						:color="progress(castLoss?.debrisPercent)"
					>{{
							formatNumber(castLoss?.debrisPercent)
						}} %
					</v-chip>
				</td>
				<td align="right">
					<ReportUtilWeight
						color="black"
						:format="currentFormat"
						:weight="(castLoss?.castWeightSubTotalLoss)"
					/>
					<v-chip
						density="compact"
						variant="tonal"
						class="font-weight-bold text-caption"
						:color="progress(castLoss?.subTotalLossPercent)"
					>{{
							formatNumber(castLoss?.subTotalLossPercent)
						}} %
					</v-chip>
				</td>
				<td align="right">
					<v-chip
						density="compact"
						variant="tonal"
						class="font-weight-bold text-caption"
						:color="progress(castLoss?.subTotalLossDebrisPercent)"
					>{{
							formatNumber(castLoss?.subTotalLossDebrisPercent)
						}} %
					</v-chip>
				</td>
			</tr>
			</tfoot>
			<v-divider/>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="d-flex flex-row align-center">
				<v-spacer/>
				<v-btn-toggle
					v-model="currentFormat"
					mandatory
				>
					<v-btn value="standard">Standard</v-btn>
					<v-btn value="compact">Compact</v-btn>
				</v-btn-toggle>
			</div>
		</template>
	</v-data-table>
</template>

<style scoped></style>