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
const jewellers = ref<any>()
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
	if (jewellers.value && jewellers.value.length > 0) {
		filter.value.jewellersIds = jewellers.value.map(jeweller => jeweller.id);
	}
	emit('search', filter.value);
}
const onClear = () => {
	jewellers.value = null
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
				<Jeweller v-model="jewellers"/>
			</div>
			<div class="pa-2 d-flex flex-column justify-start align-start ga-3">
				<!--				<div>-->
				<!--					<UtilPickableSortable-->
				<!--						width="400"-->
				<!--						:sorts-->
				<!--						v-model:sort-by="filter.sortBy"-->
				<!--						v-model:dir="filter.dir"-->
				<!--					/>-->
				<!--				</div>-->
				<div>
					<JewelryUtilMaterialSelect
						v-model:code="filter.materialCode"
						v-model:level="filter.netLevel"
					/>
				</div>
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