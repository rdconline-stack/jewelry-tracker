<script
	setup
	lang="ts"
>

const jewellers = defineModel({
	default: []
})

const filterStaff = ref<any>({
	positionId: null,
	search: null
});
const positionMap = useState<any>('staffPositionMap', () => {
	return {}
});

const loading = ref(false);
const items = ref<any[]>([]);
const fetchData = async () => {
	loading.value = true
	try {
		const data = await useStaff().listHandCounts();
		if (data) items.value = data;
		items.value = items.value.sort((a, b) => b.handed - a.handed);
	} catch (e) {
		console.error(e)
	} finally {
		loading.value = false
	}
}

const filteredStaffs = (items: any) => {
	let list = items;
	if (filterStaff.value.positionId) {
		list = list.filter((item: any) => item.positionId == filterStaff.value.positionId)
	}
	if (filterStaff.value.search) {
		list = list.filter((fi: any) => {
			return (fi.fullName + (fi.code || ''))
				.toLowerCase()
				.includes(filterStaff.value.search.toLowerCase().toLocaleString().trim())
		});
	}
	return list;
}
const mapCountEntry = ref<any>({});

const colorCount = (value: number) => {
	if (value > 10) {
		return 'error';
	}
	if (value > 7) {
		return 'warning';
	}
	if (value > 4) {
		return 'indigo'
	}
	if (value > 0) {
		return 'green'
	}
};

onMounted(() => {
	fetchData()
})
</script>

<template>
	<!--		<div class="text-center">-->
	<!--			<v-slide-group-->
	<!--				v-model="filterStaff.positionId"-->
	<!--				show-arrows-->
	<!--				:max-width="820"-->
	<!--			>-->
	<!--				<v-slide-group-item-->
	<!--					v-for="position in positions"-->
	<!--					:key="position"-->
	<!--					:value="position"-->
	<!--					#="{isSelected, toggle}"-->
	<!--				>-->
	<!--					<v-btn-->
	<!--						class="mr-1"-->
	<!--						:class="isSelected ? 'font-weight-bold' : undefined"-->
	<!--						rounded-->
	<!--						v-if="position"-->
	<!--						:color="isSelected ? 'red' : ''"-->
	<!--						variant="tonal"-->
	<!--						@click="toggle"-->
	<!--					>{{ positionMap[position]?.title }}-->
	<!--					</v-btn>-->
	<!--				</v-slide-group-item>-->
	<!--			</v-slide-group>-->
	<!--		</div>-->
	<!--		<div>-->
	<!--			<v-text-field-->
	<!--				hide-details-->
	<!--				append-inner-icon="$search"-->
	<!--				v-model="filterStaff.search"-->
	<!--			/>-->
	<!--		</div>-->
	<v-divider/>
	<v-data-iterator
		:loading
		:items-per-page="items.length"
		:items
		return-object
		v-model="jewellers"
	>
		<template #loader>
			<v-sheet
				:height="600"
				:width="820"
			>
				
				<UtilLoading icon="mdi-account"/>
			</v-sheet>
		</template>
		<template #default="{items, toggleSelect, isSelected}">
			<v-sheet
				:height="600"
				:width="820"
				class="d-flex flex-row flex-wrap ga-2 overflow-y-auto align-content-start pa-2"
			>
				<v-card
					width="190"
					class="pa-2 text-body-2"
					border
					v-for="staff in items"
					:class="isSelected(staff) ? 'bg-indigo-lighten-5' : ''"
					@click="toggleSelect(staff)"
				>
					<div class="d-flex flex-row justify-space-between">
						<div class="d-flex flex-column ga-1">
							<span class="text-caption">{{ staff.raw.code }}</span>
							<h3>{{ staff.raw.fullName }}</h3>
							<pre
								v-if="staff.raw.positionId"
								class="text-indigo"
							>{{ positionMap[staff.raw.positionId]?.title }}</pre>
						</div>
						<div>
							<v-avatar
								tile
								size="60"
								:image="useImageUrl(staff.raw.avatarUrl, 120,120)"
							>
							</v-avatar>
						</div>
					</div>
					<div class="d-flex flex-row justify-space-between align-center mt-2">
						<span>{{ $t('jw') + $t('doing') }}:</span>
						<v-chip
							v-if="staff.raw.handed >0"
							label
							size="small"
							:color="colorCount(staff.raw.handed)"
							variant="elevated"
						>x{{ staff.raw.handed }}
						</v-chip>
					</div>
				</v-card>
			</v-sheet>
		</template>
	</v-data-iterator>
</template>

<style scoped>

</style>