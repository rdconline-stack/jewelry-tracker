<script
	setup
	lang="ts"
>
const prop = defineProps<{
	filter: any
}>()

const emit = defineEmits<{
	(e: 'close'): void
	(e: 'search', filter: any): void
}>();

const sorts = ['createdAt', 'updatedAt']
const filter = ref<any>({
	sortBy: null,
	dir: 'asc',
	materialCode: null,
	netLevel: null,
	jewellerIds: null
});
const materials = useState<any[]>('materials');
const jeweller = ref<any>()
const dateTypes = ref<any[]>([
	{
		title: 'បង្កើត',
		value: 'created_at'
	},
	{
		title: 'អាចបិទបាន',
		value: 'closable_at'
	},
	{
		title: 'បិទរួច',
		value: 'closed_at'
	},
]);
onMounted(() => {
	filter.value = prop.filter
})
const onSearch = () => {
	if (jeweller.value && jeweller.value.length > 0) {
		filter.value.jewellerIds = jeweller.value[0].id;
	}
	emit('search', filter.value);
}
const onClear = () => {
	jeweller.value = null
	Object.keys(filter.value).forEach((key) => {
		if (key !== 'dir') {
			filter.value[key] = null
		}
	})
}
</script>

<template>
	<UtilDialogCard
		:title="$t('deepFilter')"
		icon="filter-menu"
		@close="emit('close')"
	>
		<div class="d-flex flex-row">
			<div>
				<UtilGridStaff
					:title="$t('pick')+$t('jeweller')"
					v-model:jeweller="jeweller"
					strategy="single"
				/>
			</div>
			<div class="pa-2 d-flex flex-column ga-3">
				<div>
					<UtilPickableSortable
						width="400"
						:sorts
						v-model:sort-by="filter.sortBy"
						v-model:dir="filter.dir"
					/>
				</div>
				<v-row
					dense
					no-gutters
					class="ga-2"
				>
					<v-col>
						<v-select
							:label="$t('material')"
							:items="materials"
							clearable
							item-value="code"
							v-model="filter.materialCode"
						/>
					</v-col>
					<v-col cols="5">
						<v-text-field
							suffix="%"
							:label="$t('netLevel')"
							type="number"
							hide-spin-buttons
							v-model="filter.netLevel"
							@keydown.enter="onSearch"
						/>
					</v-col>
				</v-row>
				<v-sheet width="180">
					<v-select
						:label="$t('dateType')"
						variant="outlined"
						hide-details
						density="comfortable"
						clearable
						:items="dateTypes"
						v-model="filter.dateFilter"
					></v-select>
				</v-sheet>
				<UtilDateRange
					:disabled="!filter.dateFilter"
					:width="350"
					@select="args => {
                                    filter.startDate = args.start;
                                    filter.endDate = args.end;
                      }"
				/>
			</div>
		</div>
		<template #submit>
			<v-btn
				variant="tonal"
				text="clear"
				color="orange"
				append-icon="mdi-restore"
				@click="onClear"
			/>
			<v-btn
				variant="flat"
				text="Search"
				append-icon="$search"
				@click="onSearch"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>