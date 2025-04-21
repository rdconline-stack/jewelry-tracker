<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	title?: string;
	height?: string | number;
	strategy?: 'all' | 'page' | 'single';
	width?: string | number;
}>(), {
	width: 820,
	height: 400,
	strategy: 'all',
	title: $t('set') + $t('jeweller')
})

const filterStaff = ref<any>({
	positionId: null,
	search: null
});
const positionMap = useStaff().positionMap();
const mapCountEntry = ref<any>({});
const loadingStaff = ref(false);
const jewellers = defineModel<any>('jeweller', {
	default: null
})
const getCountEntryByJewellerId = async () => {
	loadingStaff.value = true;
	const data = await useEntry().countByJewellerId();
	if (data) {
		data.forEach(b => {
			mapCountEntry.value[b?.jewellerId] = b.count;
		})
	}
	loadingStaff.value = false;
};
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
onMounted(() => {
	getCountEntryByJewellerId()
})
</script>

<template>
	<v-sheet
		border
		:width
		class="text-body-2 pa-2 d-flex flex-column ga-2"
	>
		<LogicEmployeeMulti
			#default="{staffs, positions}"
		>
			<div class="text-center">{{ title }}</div>
			<v-divider/>
			<div class="text-center">
				<v-slide-group
					v-model="filterStaff.positionId"
					show-arrows
					:max-width="width"
				>
					<v-slide-group-item
						v-for="position in positions"
						:key="position"
						:value="position"
						#="{isSelected, toggle}"
					>
						<v-btn
							class="mr-1"
							:class="isSelected ? 'font-weight-bold' : undefined"
							rounded
							v-if="position"
							:color="isSelected ? 'red' : ''"
							variant="tonal"
							@click="toggle"
						>{{ positionMap[position]?.title }}
						</v-btn>
					</v-slide-group-item>
				</v-slide-group>
			</div>
			<div>
				<v-text-field
					hide-details
					append-inner-icon="$search"
					v-model="filterStaff.search"
				/>
			</div>
			<v-divider/>
			<v-data-iterator
				:loading="loadingStaff"
				:items-per-page="filteredStaffs(staffs).length"
				:items="filteredStaffs(staffs)"
				return-object
				v-model="jewellers"
				:select-strategy="strategy"
			>
				<template #loader>
					<v-sheet :height>
						<UtilLoading/>
					</v-sheet>
				</template>
				<template #default="{items, toggleSelect, isSelected}">
					<v-sheet
						:height
						class="d-flex flex-row flex-wrap ga-2 overflow-y-auto align-content-start"
					>
						<v-card
							width="190"
							class="pa-2"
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
									>{{ positionMap[staff.raw.positionId].title }}</pre>
								</div>
								<div>
									<v-avatar
										tile
										size="60"
									>
										<UtilImage
											:cover="false"
											:src="staff.raw.avatarUrl"
											:width="130"
											:height="150"
										/>
									</v-avatar>
								</div>
							</div>
							<div class="d-flex flex-row justify-space-between align-center mt-2">
								<span>{{ $t('jw') + $t('doing') }}:</span>
								<v-chip
									v-if="mapCountEntry[staff.raw.id] && mapCountEntry[staff.raw.id] >0"
									label
									size="small"
									:color="colorCount(mapCountEntry[staff.raw.id])"
									variant="elevated"
								>x{{ mapCountEntry[staff.raw.id] }}
								</v-chip>
							</div>
						</v-card>
					</v-sheet>
				</template>
			</v-data-iterator>
		</LogicEmployeeMulti>
	</v-sheet>
</template>

<style scoped>

</style>