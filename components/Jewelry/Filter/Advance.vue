<script
	setup
	lang="ts"
>

const prop = defineProps<{
	filter: any
}>()
const emit = defineEmits<{
	(e: 'close'): void,
	(e: 'filter', filterObj: any)
}>();

const types = useJewelry().types;
const materials = useState<any[]>('materials');


const dateFilters = ref<any[]>([
	{
		title: 'ថ្ងៃកម្ម៉ង់',
		value: 'order_date',
		icon: 'mdi-calendar-end'
	},
	{
		title: 'ថ្ងៃយក',
		value: 'deadline',
		icon: 'mdi-timeline-question'
	},
	{
		title: 'កែប្រែ',
		value: 'updated_at',
		icon: 'mdi-timer-outline'
	}
]);
const grades = useState<any[]>('jewelryGrades', () => {
	return []
});


const filter = ref<any>({
	grade: null,
	startDate: null,
	endDate: null,
	date_filter: null,
	isManufacturing: true,
	stage: null,
	materialCode: null,
	netLevel: null,
});
const updateDateRange = (event: any) => {
	Object.keys(event).forEach((key: string) => {
		filter.value[key] = event[key]
	})
}
onMounted(() => {
	Object.keys(prop.filter).forEach((key: string) => {
		filter.value[key] = prop.filter[key]
	});
})
</script>

<template>
	<UtilDialogCard
		icon="filter-outline"
		:title="$t('deepFilter')"
		@close="emit('close')"
	>
		<v-sheet
			min-width="500"
			class="d-flex flex-column text-body-2 ga-5 pa-2"
		>
			<div
				class="d-flex flex-row justify-space-between align-center"
			>
				<pre>{{ $t('grade') }}:</pre>
				<div>
					<v-select
						min-width="120"
						:label="$t('grade')"
						:items="grades || []"
						hide-details
						item-title="code"
						item.value="code"
						v-model="filter.grade"
						clearable
					>
						<template #selection="{item}">
							{{ item.title }}
						</template>
						<template #item="{props, item}">
							<v-list-item v-bind="props">
								<template #subtitle>
									<span class="text-caption">{{ item.raw.description }}</span>
								</template>
							</v-list-item>
						</template>
					</v-select>
				</div>
			</div>
			<div class="d-flex flex-row justify-space-between align-center">
				<UtilDateRangeWithFilter
					v-model:start-date="filter.startDate"
					v-model:end-date="filter.endDate"
					v-model:date-filter="filter.date_filter"
					:width="480"
					:date-filters="dateFilters"
					@select="updateDateRange"
				/>
			</div>
			<div class="d-flex flex-row justify-space-between align-center">
				<pre>{{ $t('resource') }}:</pre>
				<v-btn-toggle
					border
					divided
					mandatory
					v-model="filter.isManufacturing"
				>
					<v-btn
						v-for="type in types"
						:append-icon="type.icon"
						:value="type.value"
						:color="type.color"
					>{{ type.title }}
					</v-btn>
				</v-btn-toggle>
			</div>
			<div
				class="d-flex flex-row justify-space-between align-center"
			>
				<pre>{{ $t('stage') }}:</pre>
				<LogicStages #="{stages}">
					<div>
						<v-select
							width="272"
							hide-details
							clearable
							:items="stages"
							v-model="filter.stage"
						>
							<template #item="{item, props}">
								<v-list-item
									v-bind="props"
									:title="$t(item.value)"
								>
								</v-list-item>
							</template>
							<template #selection="{item}">
								{{ $t(item.value) }}
							</template>
						</v-select>
					</div>
				</LogicStages>
			</div>
			<div
				class="d-flex flex-row justify-space-between align-center ga-1"
			>
				<pre>{{ $t('កម្រិតគ្រឿង') }}:</pre>
				<v-spacer/>
				<div>
					<v-select
						width="160"
						:label="$t('material')"
						:items="materials"
						item-value="code"
						item-title="name"
						clearable
						hide-details
						v-model="filter.materialCode"
					/>
				</div>
				<div>
					<v-text-field
						width="110"
						:label="$t('netLevel')"
						hide-details
						type="number"
						hide-spin-buttons
						suffix="%"
						v-model="filter.netLevel"
					/>
				</div>
			</div>
		</v-sheet>
		<template #submit>
			<v-btn
				color="primary"
				variant="flat"
				text="Search"
				append-icon="mdi-magnify"
				@click="emit('filter',filter)"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>