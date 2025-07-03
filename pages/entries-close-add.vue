<script
	setup
	lang="ts"
>
import {PrintEntry, StatementSelectEntry} from "#components";

const {back} = useRouter();

const categories = computed<any>(() => {
	const cats = useState<any[]>('entryCategories', () => {
		return []
	});
	if (cats.value && cats.value.length > 0) {
		return cats.value.filter(item => item.isRecyclable);
	}
	return []
})

const filter = ref({
	createdBys: null,
	status: 'closable',
	categoryId: null,
	entryNumber: null,
	isStatement: true,
	orderBy: 'created_at',
	orderDir: 'desc'
});
const selectedItems = ref<any[]>([]);

const dialog = ref(false);
const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('entryNumber'),
		key: 'entryNumber',
		sortable: false,
		width: 220,
	},
	{
		title: $t('quantity') + $t('jw'),
		key: 'totalCount',
		sortable: false,
		align: 'end',
		fixed: true,
		width: 100,
	},
	{
		title: 'ទម្ងន់ផ្តល់',
		key: 'give',
		sortable: false,
		align: 'center',
		children: [
			{
				title: 'កញ្ចប់',
				key: 'weightInit',
				sortable: false,
				align: 'start',
				width: 100,
				
			},
			{
				title: $t('spare'),
				key: 'weightSpare',
				sortable: false,
				align: 'end',
				width: 90,
			},
			{
				title: $t('material'),
				key: 'weightAddedMaterial',
				sortable: false,
				align: 'end',
				width: 90,
			},
			{
				title: $t('stone'),
				key: 'weightAddedStone',
				sortable: false,
				align: 'end',
				width: 100,
			},
		]
	},
	{
		title: $t('weight') + $t('return'),
		key: 'return',
		align: 'center',
		sortable: false,
		children: [
			{
				title: $t('jw'),
				key: 'weightUpdate',
				sortable: false,
				align: 'start',
				width: 100,
			},
			{
				title: $t('stone'),
				key: 'weightRemainingStone',
				sortable: false,
				align: 'end',
				width: 90,
			},
			{
				title: $t('debris') + ' ♻',
				key: 'weightRemainingMaterialAudit',
				sortable: false,
				align: 'end',
				width: 90,
			},
			{
				title: $t('material'),
				key: 'weightRemainingMaterial',
				sortable: false,
				align: 'end',
				width: 100,
			},
		]
	},
	
	{
		title: $t('weight') + $t('loss'),
		key: 'weightLoss',
		sortable: false,
		align: 'end'
	},
	
	
	{
		sortable: false,
		align: 'center',
		key: 'updatedAt',
		width: 250
	}
];

const userState = ref<'created' | 'closable'>('created');

const component = shallowRef();

const eventAndProp = shallowRef({
	prop: {},
	event: {}
})

const dialogComponent = ref(false)
const loading = ref(false)
const currentPage = ref(1);
const itemsPerPage = ref(15);

const items = ref<any[]>([]);
const paginationServer = ref();
const countsServer = ref();
const summaryServer = ref();
const fetchData = async () => {
	loading.value = true;
	const {records, summary, pagination, counts} = await useEntry().list(
		{
			limit: itemsPerPage.value,
			page: currentPage.value,
			...filter.value
		}
	)
	if (records) {
		items.value = records;
	}
	if (counts) {
		countsServer.value = counts;
	}
	if (pagination) {
		paginationServer.value = pagination
	}
	if (summary) {
		summaryServer.value = summary;
	}
	loading.value = false
}

const onFilter = () => {
	currentPage.value = 1;
	fetchData()
}
const resetFilter = () => {
	filter.value.createdBys = null;
	filter.value.categoryId = null;
	filter.value.entryNumber = null;
	selectedItems.value = [];
	onFilter()
}

const detailEntry = (item: any) => {
	eventAndProp.value = {
		prop: {
			item,
			hideFooter: true,
			previewState: true
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	component.value = PrintEntry;
}

const validateSelectedItem = (id: number): boolean => {
	const isFound = selectedItems.value.find(item => item.id === id);
	return !!isFound;
}
const selectedRow = (a: any, b: any) => {
	if (!validateSelectedItem(b.item.id)) {
		component.value = StatementSelectEntry
		eventAndProp.value = {
			prop: {
				entry: b.item
			},
			event: {
				close: () => {
					dialogComponent.value = false
				},
				select: (event: any) => {
					if (event) {
						selectedItems.value.push(event)
					}
					dialogComponent.value = false
				}
			}
		}
	} else {
		detailEntry(b.item)
	}
	dialogComponent.value = true
}
const onCloseDialog = (event: any) => {
	if (event) {
		resetFilter();
	}
	dialog.value = false
}
const rowClass = (row: any) => {
	return (validateSelectedItem(row.item.id)) ? {
		class: 'bg-success-light'
	} : ''
}
onMounted(() => {
	fetchData()
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				class="font-weight-bold"
				color="indigo"
				prepend-icon="mdi-arrow-left"
				rounded
				variant="tonal"
				:text="$t('return')"
				@click="back"
			></v-btn>
			<span class="text-body-1 font-weight-bold ml-3">{{
					$t('close') + $t('entry') + $t('jeweller') + $t('add')
				}} </span>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row">
		<v-sheet class="flex-fill">
			<v-data-table-virtual
				hover
				fixed-header
				density="compact"
				:headers
				:height="$vuetify.display.height - 225"
				:items
				:loading
				:row-props="rowClass"
				@click:row="selectedRow"
			>
				<template #top>
					<LogicUser
						:user-ids="summaryServer ? summaryServer.createdBys : []"
						#="{filteredUsers}"
					>
						<div class="d-flex flex-row align-center ga-2 px-2 pb-2 py-2">
							<div>
								<v-select
									label="អ្នកបង្កើតបញ្ជី"
									chips
									min-width="200"
									max-width="500"
									multiple
									hide-details
									:items="filteredUsers"
									item-title="fullName"
									item-value="id"
									clearable
									v-model="filter.createdBys"
								>
									<template #item="{props, item}">
										<v-list-item
											class="border-b"
											v-bind="props"
										>
											<template #append>
												<v-avatar size="45">
													<UtilImage
														v-if="item.raw.avatarUrl"
														:cover="true"
														:src="item.raw.avatarUrl"
													/>
													<v-img
														v-else
														src="no-avatar.jpg"
													/>
												</v-avatar>
											</template>
										</v-list-item>
									</template>
								</v-select>
							</div>
							<div>
								<v-select
									width="220"
									:items="categories"
									:label="$t('category')"
									item-value="id"
									hide-details
									clearable
									v-model="filter.categoryId"
								>
									<template #item="{props, item}">
										<v-list-item
											:color="item.raw.color"
											v-bind="props"
										>
											<template #title>
												<div
													class="text-body-2 font-weight-bold"
												>{{ item.title }}
												</div>
											</template>
											<template #append>
												<v-icon
													:color="item.raw.color"
													:icon="item.raw.icon"
												/>
											</template>
										</v-list-item>
									</template>
								</v-select>
							</div>
							<div>
								
								<v-text-field
									:label="$t('search')"
									width="220"
									hide-details
									append-inner-icon="$search"
									v-model="filter.entryNumber"
									@keydown.enter="onFilter"
								/>
							</div>
							<div class="pt-2">
								<v-btn
									:loading
									:disabled="loading"
									icon="$search"
									@click="onFilter"
								></v-btn>
							</div>
						</div>
					</LogicUser>
					<v-divider/>
				</template>
				<template #no-data>
					<UtilEmpty :text="$t('noData')"/>
				</template>
				<template #loading>
					<UtilLoading/>
				</template>
				<template #item.entryNumber="{ value,item}">
					<LogicEntryCategory
						:id="item.categoryId"
						#default="{
							title,icon,color,
							entry
						}"
					>
						<v-badge
							:model-value="entry.isRecyclable"
							icon="$debris"
							color="primary"
						>
							<v-chip
								label
								size="small"
								:color="color"
								:text="title"
								:append-icon="icon"
							/>
						</v-badge>
					</LogicEntryCategory>
					<div><b
						class="text-primary"
					>{{ value }}</b></div>
					<div class="d-flex flex-row align-center ga-1">
						<v-chip
							v-if="item.castRemark"
							size="small"
							variant="flat"
							color="indigo"
						>{{ item.castRemark }}
						</v-chip>
						<span
							class="text-caption"
							v-if="item.castEntryNumber"
						>{{ item.castEntryNumber }}</span>
					</div>
				</template>
				<template #item.totalCount="{value}">
					<b
						class="font-weight-bold"
					>x{{ value }}
					</b>
				</template>
				
				
				<template #item.weightInit="{value}">
					<strong>{{ formatNum(value, 'standard', 1) }}</strong>
				</template>
				<template #item.weightSpare="{value}">
					<span
						v-if="value"
					>{{ formatNum(value, 'standard', 1) }}</span>
				</template>
				<template #item.weightAddedMaterial="{value}">
					<span
						v-if="value"
					>+ {{ formatNum(value, 'standard', 1) }}</span>
				</template>
				
				<template #item.weightAddedStone="{value}">
					<div
						class="border-e fill-height d-flex flex-row align-center justify-end pr-3"
					
					>
						<span v-if="value">
							+{{ formatNum(value) }}</span>
					</div>
				</template>
				<template #item.weightUpdate="{value}">
					<strong class="text-success">{{ formatNum(value, 'standard', 1) }}</strong>
				</template>
				<template #item.weightRemainingStone="{value}">
					<span
						v-if="value"
						class="text-primary text-body-2"
					>{{ formatNum(value) }}</span>
				</template>
				<template #item.weightRemainingMaterialAudit="{value}">
					<span
						v-if="value"
						class="text-primary text-body-2"
					>{{ formatNum(value) }}</span>
				</template>
				
				<template #item.weightRemainingMaterial="{value}">
					<div class="border-e fill-height d-flex flex-row align-center justify-end pr-3">
						<b
							v-if="value"
							class="text-accent font-weight-bold text-body-1"
						>{{ formatNum(value) }}</b>
					</div>
				</template>
				<template #item.weightLoss="{value,item}">
					<span
						class="font-weight-bold text-body-1 text-error"
					>
							{{ formatNum(Math.abs(value)) }}
						</span>
					<div
						v-if="value < 0"
						class="text-caption"
					>{{ $t('over') }}
					</div>
				</template>
				<template #item.updatedAt="{item}">
					<UtilUserCreatedByProfile
						:width="200"
						v-if="item[userState+'ByProfile']"
						:item="item[userState+'ByProfile']"
						:date="item[userState+'At']"
						:show-time-ago="true"
					/>
				</template>
				
				
				<template #header.give="{column}">
					<div class="border-e fill-height d-flex flex-row align-center justify-center">{{
							column.title
						}}
					</div>
				</template>
				<template #header.return="{column}">
					<div class="border-e fill-height d-flex flex-row align-center justify-center">{{
							column.title
						}}
					</div>
				</template>
				<template #header.weightAddedStone="{column}">
					<div class="border-e fill-height d-flex flex-row align-center justify-end pr-3">{{
							column.title
						}}
					</div>
				</template>
				<template #header.weightRemainingMaterial="{column}">
					<div class="border-e fill-height d-flex flex-row align-center justify-end pr-3">
						{{ column.title }}
					</div>
				</template>
				
				<template #header.updatedAt>
					<div>
						<v-btn-toggle
							density="compact"
							border
							mandatory
							divided
							color="indigo"
							v-model="userState"
						>
							<v-btn
								size="small"
								value="created"
								append-icon="$last"
								:text="$t('create')"
							/>
							<v-btn
								size="small"
								append-icon="mdi-check-circle-outline"
								value="updated"
								:text="$t('closable')"
							/>
						</v-btn-toggle>
					</div>
				</template>
				
				<template #bottom>
					<v-divider/>
					<div
						class="d-flex flex-row align-center ga-1 pa-1"
					>
						<template v-if="countsServer">
							<v-item-group
								v-for="count in countsServer"
							>
								<LogicEntryCategory
									:id="count.categoryId"
									#="{title, color, entry}"
								>
									<v-chip
										class="text-body-2"
										v-if="entry.isRecyclable"
									>
										<template #prepend>
											<span :class="`text-${color}`">{{ title }}</span>
										</template>
										<template #append>
											<b class="pl-1">x{{ formatNum(count.count) }}</b>
										</template>
									</v-chip>
								</LogicEntryCategory>
							</v-item-group>
						</template>
						<v-spacer/>
						<UtilTablePagination
							deep
							:pagination="paginationServer"
							v-model:items-per-page="itemsPerPage"
							v-model:current-page="currentPage"
							:loading
							@updated="fetchData"
						/>
					
					</div>
				</template>
			</v-data-table-virtual>
		</v-sheet>
		<v-card
			width="400"
			min-width="400"
			class="border ma-1 d-flex flex-column"
			rounded
		>
			<v-card-title class="pa-3 d-flex flex-row ga-3 text-subtitle-1">
				<v-badge
					color="error"
					:content="selectedItems.length"
				>
					<v-icon icon="mdi-list-box-outline"/>
				</v-badge>
				<span>{{ $t('total') + $t('entry') }}</span>
			</v-card-title>
			<v-divider/>
			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold">
				<div class="d-flex flex-row ga-2">
					<v-icon icon="mdi-necklace"/>
					<span>{{ $t('quantity') + $t('jw') }}:</span>
				</div>
				<v-chip class="font-weight-bold">{{ formatNum(sumArray(selectedItems, 'totalCount')) }}</v-chip>
			</div>
			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold">
				<div class="d-flex flex-row ga-3">
					<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>
					<span>{{ $t('weightInit') }}:</span></div>
				<v-chip
					variant="text"
					class="font-weight-bold text-body-1"
					color="indigo"
				>{{ formatNum(sumArray(selectedItems, 'weightInit')) }}
				</v-chip>
			</div>
			<div class="d-flex flex-row justify-space-between pa-3 ">
				<div class="d-flex flex-row ga-3">
					<v-icon icon="mdi-barley"/>
					<span>{{ $t('weightSpare') }}:</span></div>
				<v-chip
					variant="text"
					color="indigo-accent-4"
					class="text-body-1 font-weight-bold"
				>{{ formatNum(sumArray(selectedItems, 'weightSpare')) }}
				</v-chip>
			</div>
			<div class="d-flex flex-row justify-space-between pa-3 ">
				<div class="d-flex flex-row ga-3">
					<v-icon icon="mdi-plus-circle"/>
					<span>{{ $t('weight') + $t('add') }}:</span></div>
				<v-chip
					variant="text"
					class="text-body-1"
				>{{
						formatNum(sumArray(selectedItems, 'weightAddedMaterial') + sumArray(selectedItems, 'weightAddedStone'))
					}}
				</v-chip>
			</div>
			<div class="d-flex flex-row justify-space-between pa-3 ">
				<div class="d-flex flex-row ga-3">
					<v-icon icon="mdi-shimmer"/>
					<span>{{ $t('remain') + $t('jeweller') }}:</span></div>
				<v-chip
					variant="text"
				>{{
						formatNum(sumArray(selectedItems, 'weightRemainingMaterial') + sumArray(selectedItems, 'weightRemainingStone'))
					}}
				</v-chip>
			</div>
			<div class="d-flex flex-row justify-space-between pa-3 text-warning">
				<div class="d-flex flex-row ga-3">
					<v-icon icon="mdi-tray-alert"/>
					<span>{{ $t('debris') + '♻' }}:</span></div>
				<v-chip
					variant="text"
					class="text-body-1 text-black"
				>{{ formatNum(sumArray(selectedItems, 'weightRemainingMaterialAudit')) }}
				</v-chip>
			</div>
			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold ">
				<div class="d-flex flex-row ga-3">
					<v-icon icon="mdi-arrow-bottom-left-thin-circle-outline"/>
					<span>{{ $t('weightUpdate') }}:</span></div>
				<v-chip
					color="indigo font-weight-bold"
					variant="text"
					class="text-body-1"
				>{{ formatNum(sumArray(selectedItems, 'weightUpdate')) }}
				</v-chip>
			</div>
			<div class="d-flex flex-row justify-space-between pa-3">
				<div class="d-flex flex-row ga-3 text-red">
					<v-icon icon="mdi-alert"/>
					<span>{{ $t('weightLoss') }}:</span></div>
				<v-chip
					variant="tonal"
					class="text-body-2 font-weight-bold"
					color="red"
				>{{ formatNum(sumArray(selectedItems, 'weightLoss')) }}
				</v-chip>
			</div>
			<v-spacer/>
			<v-divider/>
			<v-card-actions>
				<v-btn
					:disabled="selectedItems.length == 0"
					height="50"
					variant="flat"
					append-icon="mdi-card-search"
					block
					text="preview"
					@click="dialog=true"
				
				/>
			</v-card-actions>
		</v-card>
	</div>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<EntryClearancePreview
			v-model:items="selectedItems"
			@close="onCloseDialog"
		/>
	</v-dialog>
	<v-dialog
		v-model="dialogComponent"
		width="auto"
	>
		<component
			:is="component"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>