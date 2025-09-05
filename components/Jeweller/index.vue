<script
	setup
	lang="ts"
>
//if position not work init useStaff().positionList(true) before start this component
const jewellers = defineModel({
	default: []
});
const height = ref(600);
const width = ref(820);

const filter = ref<any>({
	positionId: null,
	search: null
});
const s = useState<any[]>('staffPositions', () => {
	return [];
})

const positions = ref([]);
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
		const existPosition = [...new Set(items.value.map(item => item.positionId))]
			.filter(value => value);
		console.log(existPosition);
		const handByGroup = (id: number) => (items.value ?? [])
			.filter(item => item.positionId === id)
			.reduce((a, b) => a + b.handed, 0)
		s.value
			.filter(p => p.org === 'JW' && !p.isDeleted)
			.forEach((value) => {
				positions.value.push({...value, handed: handByGroup(value.id)});
			})
		positions.value = positions.value
			.sort((a, b) => b.handed - a.handed)
			.filter(value => existPosition.includes(value.id));
	} catch (e) {
		console.error(e)
	} finally {
		loading.value = false
	}
}


const filteredStaffs = computed(() => {
	let list: any[] = items.value;
	if (filter.value.positionId) list = list.filter((item: any) => item.positionId === filter.value.positionId)
	if (filter.value.search) {
		list = searchStringKey(list, ['code', 'fullName'], filter.value.search)
	}
	return list;
})

const warningColor = (value: number) => {
	const colorRanges = [
		{min: 11, color: 'error'},
		{min: 6, color: 'accent'},
		{min: 3, color: 'indigo'},
		{min: 1, color: 'green'},
	];
	for (const range of colorRanges) {
		if (value >= range.min) {
			return range.color;
		}
	}
	return;
};

onMounted(() => {
	fetchData()
})
</script>

<template>
	<v-sheet
		:max-width="width"
		class="text-center py-1 pb-1"
	>
		<v-slide-group
			v-model="filter.positionId"
			show-arrows
			center-active
		>
			<v-slide-group-item
				v-for="position in positions"
				:key="position"
				:value="position.id"
				#="{isSelected, toggle}"
			>
				<v-btn
					class="mr-1 mb-1"
					size="small"
					:color="isSelected ? 'red' : ''"
					:variant="isSelected ? 'flat' : 'tonal'"
					rounded
					@click="toggle"
				>
					<template #default>
						<span class="text-caption">{{
								position.title
							}} <span
								v-show="position.handed > 0"
								class="text-caption font-weight-bold"
								:class="isSelected ? '': `text-${warningColor(position.handed)}`"
							>x{{ position?.handed }}</span></span>
					</template>
				</v-btn>
			</v-slide-group-item>
		</v-slide-group>
	</v-sheet>
	<div class="pa-1">
		<v-text-field
			autofocus
			hide-details
			placeholder="កូដ, ឈ្មោះ.."
			append-inner-icon="$search"
			v-model="filter.search"
		/>
	</div>
	<v-data-iterator
		:loading
		:items-per-page="items.length"
		:items="filteredStaffs"
		return-object
		v-model="jewellers"
	>
		<template #loader>
			<v-sheet
				:height
				:width
			>
				<UtilLoading icon="mdi-account"/>
			</v-sheet>
		</template>
		<template #no-data>
			<v-sheet
				:height
				:width
			>
				<UtilEmpty/>
			</v-sheet>
		</template>
		<template #default="{items, toggleSelect, isSelected}">
			<v-sheet
				:height
				:width
				class="d-flex flex-row flex-wrap ga-2 overflow-y-auto align-content-start pa-2"
			>
				<template v-for="staff in items">
					<v-hover #default="{props: hover, isHovering}">
						<v-card
							v-bind="hover"
							width="190"
							class="pa-2 text-body-2"
							:border="!isHovering || isSelected(staff)"
							:elevation="isHovering && !isSelected(staff) ? 5:0"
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
										icon="mdi-account-circle"
										:image="useImageUrl(staff.raw.avatarUrl, 120,120)"
										:variant="'tonal'"
									>
									</v-avatar>
								</div>
							</div>
							<div class="d-flex flex-row justify-space-between align-center mt-2">
								<span class="text-caption">{{ $t('jw') + $t('doing') }}:</span>
								<v-chip
									v-if="staff.raw.handed >0"
									variant="elevated"
									elevation="5"
									label
									size="small"
									:color="warningColor(staff.raw.handed)"
								>x{{ staff.raw.handed }}
								</v-chip>
							</div>
						</v-card>
					</v-hover>
				</template>
			</v-sheet>
		</template>
	</v-data-iterator>
</template>

<style scoped>

</style>