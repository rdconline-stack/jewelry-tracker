<script
	setup
	lang="ts"
>

const route = useRoute();
const {replace} = useRouter()
const menus = [
	{
		title: $t('entry'),
		icon: 'mdi-note-multiple-outline',
		color: 'success',
		value: 'TABLE',
		path: '/entry/list'
	},
	{
		title: $t('entryDetail'),
		icon: 'mdi-progress-wrench',
		color: 'amber-darken-4',
		value: 'DETAIL',
		path: '/entry/detail'
	}
];
const viewState = ref<'TABLE' | 'DETAIL'>('TABLE');
const resetQuery = () => {
	replace({
		query: {}
	})
}

const {data: categories, status} = await useLazyAsyncData('entry-category', () => useEntryCategory().list(true, {
	entry_count: 'in_progress',
}));
const categoryIndex = ref(0)
const entryCatId = computed(() => {
	if (categoryIndex.value > 0) {
		return (categories.value || [])[categoryIndex.value - 1].id;
	} else {
		return null;
	}
})

provide('entry-category-id', entryCatId)
const eventEntry = (event: string) => {
	resetQuery()
	filterDetail.value.status = null
	filterDetail.value.entryNumber = event
	viewState.value = 'DETAIL'
}
const eventDetail = (event: string) => {
	resetQuery()
	filterEntry.value.status = null
	filterEntry.value.entryNumber = event
	viewState.value = 'TABLE'
}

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
const filterEntry = ref<any>({
	status: 'in_progress',
	onlyMe: false,
	searchBy: 'multi',
	dateFilter: null,
	startDate: null,
	isStatement: null,
	endDate: null,
	entryNumber: null,
	orderBy: 'created_at',
	orderDir: 'desc'
})


const isExpand = ref(false);
const filterDetail = ref<any>({
	onlyMe: false,
	entryNumber: null,
	status: null,
	isClosed: false,
	jewellerIds: null,
	materialCode: null,
	netLevel: null,
	weight: null,
	dateFilter: null,
	startDate: null,
	endDate: null,
	orderNumber: null,
	search: null,
	orderBy: 'updated_at',
	orderDir: 'desc'
});

const reset = () => {
	resetQuery()
	filterEntry.value = {
		status: 'in_progress',
		onlyMe: false,
		searchBy: 'multi',
		dateFilter: null,
		startDate: null,
		endDate: null,
		entryNumber: null,
		isStatement: null,
		orderBy: 'created_at',
		orderDir: 'desc'
	}
	filterDetail.value = {
		onlyMe: false,
		entryNumber: null,
		status: null,
		isClosed: false,
		jewellerIds: null,
		materialCode: null,
		netLevel: null,
		weight: null,
		dateFilter: null,
		startDate: null,
		endDate: null,
		orderNumber: null,
		search: null,
		orderBy: 'updated_at',
		orderDir: 'desc'
	}
	
}
callOnce(async () => {
	await useStaff().positionList()
	await useStaff().list();
	await useJewelry().listGrade(true)
})
onMounted(() => {
	if (route.query) {
		filterEntry.value.entryNumber = route.query.entryNumber
		setTimeout(() => {
			resetQuery()
		}, 500)
	}
})
</script>

<template>
	<v-card
		class="d-flex flex-row justify-space-between align-center pr-2 bg-indigo-lighten-5"
	>
		<v-sheet
			class="bg-transparent pa-2"
			max-width="300"
		>
			<v-btn-toggle
				border
				mandatory
				v-model="viewState"
				@update:model-value="reset"
			>
				<v-btn
					v-for="m in menus"
					:append-icon="m.icon"
					:text="m.title"
					:color="m.color"
					:value="m.value"
				/>
			</v-btn-toggle>
		</v-sheet>
		<dev-only>
			<v-btn
				icon="mdi-account"
				to="/entry_jeweller"
			></v-btn>
		</dev-only>
		<!--<editor-fold desc="entry category">-->
		<v-sheet
			max-width="1500"
			class="mx-auto d-flex justify-center bg-indigo-lighten-5 overflow-x-auto"
		>
			<div v-if="status== 'pending'">
				loading data
			</div>
			<div v-if="status == 'success'">
				<v-slide-group
					show-arrows
					mandatory
					center-active
					v-model="categoryIndex"
				>
					<v-slide-group-item
						v-slot="{ isSelected, toggle }"
					>
						<v-btn
							class="ma-2 font-weight-bold"
							rounded
							:color="isSelected ? 'primary' : ''"
							@click="toggle"
						>
							{{ $t('all') }}
						</v-btn>
					</v-slide-group-item>
					<v-slide-group-item
						v-for="ec in categories"
						v-slot="{ isSelected, toggle }"
						selected-class="bg-success"
					>
						<v-btn
							class="my-2"
							rounded
							:color="isSelected ? 'primary': ''"
							:value="ec.id"
							variant="elevated"
							@click="toggle"
						>
							<v-icon
								:color="ec.color"
								:icon="ec.icon"
							/>
							<v-badge
								color="error"
								floating
								inline
								:model-value="!!(ec.entryCount)"
								:content="ec.entryCount"
							>
								<span>{{ ec.title }}</span>
							</v-badge>
						</v-btn>
					</v-slide-group-item>
				</v-slide-group>
			</div>
		</v-sheet>
		<!--</editor-fold>-->
		<v-menu>
			<template v-slot:activator="{props}">
				<v-btn
					color="primary"
					append-icon="mdi-account-arrow-right-outline"
					v-bind="props"
					variant="flat"
				>
					{{ $t('addEntry') }}
				</v-btn>
			</template>
			<template #default>
				<LogicEntryCategory v-slot="{categories }">
					<v-list
						class="pa-0"
						density="default"
					>
						<template
							v-for="type in categories"
						>
							<v-hover #default="{props, isHovering}">
								<v-list-item
									:to="`/entry_add?category_id=${type.id}`"
									class="text-body-2 border-b"
									v-bind="props"
									:class="isHovering? 'py-2':''"
								>
									<template #prepend>
										<div class="d-flex flex-column align-start">
											<div
												:class="isHovering ? 'font-weight-bold':''"
											>{{ type.title }}
											</div>
											<v-chip
												color="accent"
												v-if="type.isRecyclable"
												size="small"
												append-icon="$debris"
												text="បញ្ជីកម្ទេច"
											/>
										</div>
									</template>
									<template #append>
										<v-icon
											:color="type.color"
										>{{ type.icon }}
										</v-icon>
									</template>
								</v-list-item>
							</v-hover>
						</template>
						<v-divider class="border-dashed my-3"></v-divider>
						<v-list-item
							class="text-body-2 font-weight-bold border-t bg-deep-orange-accent-1"
							to="/entry-add-fast"
						>
							<template #prepend>
								{{ $t('fastEntry') }}
							</template>
							<template #append>
								<v-icon
									color="pink"
								>mdi-flash
								</v-icon>
							</template>
						</v-list-item>
					</v-list>
				</LogicEntryCategory>
			</template>
		</v-menu>
	</v-card>
	<v-divider class="border-dashed"/>
	<div>
		<template
			v-if="viewState== 'TABLE'"
		>
			<EntryTable
				v-model:filter="filterEntry"
				@switch="eventEntry"
			>
				<template #filter="{refresh, resetFilter}">
					<div class="d-flex flex-row align-center justify-space-between">
						<div class="d-flex flex-row pa-2 ga-2 align-center">
							<v-checkbox
								color="indigo"
								v-model="filterEntry.onlyMe"
								:label="$t('myEntry')"
								hide-details
							/>
							<v-sheet
								width="220"
							>
								<EntryUtilStatus
									v-model:status="filterEntry.status"
									@update:status="refresh"
								/>
							</v-sheet>
							<div v-if="filterEntry.status == 'closable'">
								<v-checkbox
									color="warning"
									class="text-body-2"
									hide-details
									density="comfortable"
									:label="$t('mustDoDebris')"
									v-model="filterEntry.isStatement"
								></v-checkbox>
							</div>
							<v-sheet
								width="190"
								class="bg-transparent"
							>
								<v-text-field
									placeholder="លេខបញ្ជីជាង,...."
									:label="$t('entryNumber')"
									hide-details
									clearable
									@keydown.enter="refresh"
									v-model.lazy="filterEntry.entryNumber"
								/>
							
							</v-sheet>
							<v-btn
								variant="flat"
								color="primary"
								icon="mdi-magnify"
								@click="refresh"
							></v-btn>
							<v-btn
								color="accent"
								variant="text"
								text="reset"
								append-icon="$reset"
								@click="resetFilter"
							/>
						</div>
					
					</div>
				</template>
			</EntryTable>
		</template>
		<template
			v-if="viewState == 'DETAIL'"
		>
			<EntryDetail
				@switch="eventDetail"
				v-model:filter="filterDetail"
			>
				<template #filter="{refresh, resetFilter}">
					<div class="d-flex flex-row pa-2 ga-2 align-center">
						<v-checkbox
							color="indigo"
							v-model="filterDetail.onlyMe"
							:label="$t('myEntry')"
							hide-details
						>
							<template #label>
								<b>{{ $t('myEntry') }}</b>
							</template>
						</v-checkbox>
						<v-sheet
							min-width="220"
						>
							<EntryUtilDetailStatus
								type="toggle"
								v-model:status="filterDetail.status"
								@update:status="refresh"
							/>
						</v-sheet>
						<v-btn
							variant="text"
							:icon="isExpand ? 'mdi-chevron-left' :'mdi-chevron-right'"
							@click="isExpand = !isExpand"
						></v-btn>
						<template v-if="isExpand">
							<v-sheet width="150">
								<v-select
									:label="$t('dateType')"
									variant="outlined"
									hide-details
									density="comfortable"
									hide-spin-buttons
									hide-selected
									clearable
									:menu="false"
									:items="dateTypes"
									v-model="filterDetail.dateFilter"
								></v-select>
							</v-sheet>
							<UtilDateRange
								:disabled="!filterDetail.dateFilter"
								:width="330"
								@select="args => {
                                  filterDetail.startDate = args.start;
                                  filterDetail.endDate = args.end;
                                }"
							/>
							<v-sheet
								width="310"
								class="bg-transparent"
							>
								<UtilPickStaff
									variant="multi"
									:label="$t('jeweller')"
									@selected="arg => {
                                        filterDetail.jewellerIds = arg;
                                     }"
									@clear="() => {
                                        filterDetail.jewellerIds = null;
                                    }"
								/>
							</v-sheet>
							<v-sheet
								width="180"
								class="bg-transparent"
							>
								<UtilMaterialAndNetLevel
									:show-weight="false"
									:label="$t('material')"
									v-model:net-level="filterDetail.netLevel"
									v-model:material-code="filterDetail.materialCode"
								/>
							</v-sheet>
						</template>
						<v-sheet
							width="190"
							class="bg-transparent"
						>
							<v-text-field
								append-inner-icon="mdi-symbol"
								variant="solo-inverted"
								density="comfortable"
								:placeholder="$t('entryNumber')"
								hide-details
								class="text-body-2"
								clearable
								@keydown.enter="refresh"
								v-model.lazy="filterDetail.entryNumber"
							/>
						
						</v-sheet>
						
						<v-sheet
							width="220"
							class="bg-transparent"
						>
							<v-text-field
								:label="$t('search')"
								append-inner-icon="$search"
								placeholder="លេខកូដគ្រឿង"
								v-model="filterDetail.search"
								hide-details
								clearable
								@keydown.enter="refresh"
							/>
						</v-sheet>
						<v-btn
							variant="flat"
							color="primary"
							icon="mdi-magnify"
							@click="refresh"
						></v-btn>
						<v-btn
							icon="mdi-refresh"
							variant="text"
							color="warning"
							@click="resetFilter"
						></v-btn>
					
					</div>
				</template>
			</EntryDetail>
		</template>
	</div>
</template>

<style scoped>
</style>