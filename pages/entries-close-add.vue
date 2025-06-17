<script
	setup
	lang="ts"
>
import {PrintEntry, StatementCreatePickDate} from "#components";

const {back} = useRouter();


const date = ref();
const onPickDate = () => {
	component.value = StatementCreatePickDate
	eventAndProp.value = {
		prop: {},
		event: {
			close: () => {
				dialog.value = false
			},
			selected: (event: any) => {
				date.value = event
				dialog.value = false
			}
		}
	}
	
	dialog.value = true
}

const {data, status} = await useLazyAsyncData(`cast-by-day`, () => useCast().listCast({
	dateFilter: 'cast_date',
	startDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
	endDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
	status: 'cut',
	limit: 100
}), {
	immediate: false,
	watch: [date]
})
const casts = computed(() => {
	if (status.value == 'success') {
		return data.value?.records
	}
	return []
});

const selectedCast = ref()

const {
	data: entry,
	status: entryStatus
} = await useLazyAsyncData('entry-by-cast', () => useEntry().listByCastId(selectedCast.value), {
	immediate: false,
	watch: [selectedCast]
})


const categories = computed<any>(() => {
	const cats = useState('entryCategories');
	return cats.value ? cats.value : [];
})

const itemPerPage = (25);
const filter = ref({
	createdBys: null,
	status: 'closable',
	categoryId: null,
	entryNumber: null,
	isStatement: true,
});
const selectedItems = ref<any[]>([])
const resetFilter = () => {
	filter.value.createdBys = null;
	filter.value.categoryId = null;
	filter.value.entryNumber = null;
	selectedItems.value = [];
	
}

const dialog = ref(false);

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('category'),
		key: 'categoryId',
		sortable: false,
		width: 180,
	},
	{
		title: $t('entryNumber'),
		key: 'entryNumber',
		sortable: false,
	},
	{
		title: $t('quantity') + $t('jw'),
		key: 'totalCount',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('weightInit'),
		key: 'weightInit',
		sortable: false,
		align: 'start'
	},
	{
		title: $t('weight') + $t('spare'),
		key: 'weightSpare',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('weight') + $t('add'),
		key: 'weightAdd',
		sortable: false,
		align: 'center',
		value: (item: any) => formatNumber(item.weightAddedMaterial + item.weightAddedStone),
	},
	{
		title: $t('remain') + $t('jeweller'),
		key: 'materialStone',
		sortable: false,
		align: 'center',
		value: (item: any) => formatNumber(item.weightRemainingMaterial + item.weightRemainingStone)
	},
	{
		title: $t('debris') + ' ♻',
		key: 'debris',
		sortable: false,
		align: 'center',
		value: (item: any) => formatNumber(item.weightRemainingMaterialAudit)
	},
	{
		title: $t('weight') + $t('accept'),
		key: 'weightUpdate',
		sortable: false,
		align: 'end'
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

const currentPage = ref(1);
const userState = ref<'created' | 'closable'>('created');

const component = shallowRef();

const eventAndProp = shallowRef({
	prop: {},
	event: {}
})

const dialogComponent = ref(false)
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
	
	dialogComponent.value = true;
	
}

const onCloseDialog = (event: any) => {
	if (event) {
		resetFilter();
	}
	dialog.value = false
}
</script>

<template>
	<v-toolbar
		density="comfortable"
		elevation="0"
	>
		<template #prepend>
			<v-btn
				class="font-weight-bold"
				color="primary"
				prepend-icon="$back"
				rounded
				variant="tonal"
				:text="$t('return')"
				@click="back"
			/>
			<strong class="pl-2">
				{{ $t('closeEntryJewellerByDay') }}
			</strong>
		</template>
		<template #append>
			<div>
				<v-btn
					variant="tonal"
					color="primary"
					height="50"
					block
					append-icon="$date"
					:text="$t('pickDate')"
					@click="onPickDate"
				/>
			</div>
			<div class="pa-1">
				<v-text-field
					active
					variant="solo"
					width="200"
					hide-details
					clearable
					readonly
					:model-value="date"
				/>
			</div>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row ga-1 pa-1">
		<div class="flex-fill">
			<UtilLoading v-if="status == 'pending'"/>
			<template v-if="status == 'success'">
				<v-chip-group
					v-model="selectedCast"
					selected-class="text-primary font-weight-bold"
					mandatory
				>
					<v-chip
						v-for="cast in casts"
						:key="cast.id"
						:text="cast.remark"
						:value="cast.id"
					></v-chip>
				</v-chip-group>
				<v-divider/>
				<v-data-table-virtual
					:loading="entryStatus == 'pending'"
					:items="entry || []"
				>
				
				</v-data-table-virtual>
			</template>
		</div>
		<v-card
			width="800"
			:height="$vuetify.display.height - 115"
			border
		></v-card>
	</div>
	<!--	<div class="d-flex flex-row">-->
	<!--		<v-sheet class="flex-fill">-->
	<!--			<UtilTableServer-->
	<!--				:item-per-page="itemPerPage"-->
	<!--				url="/api/entry/list"-->
	<!--				#="{items,loading,onFilter,pagination, handlerPagination, summary,counts}"-->
	<!--			>-->
	<!--				<v-data-table-server-->
	<!--					hover-->
	<!--					class="text-body-2"-->
	<!--					fixed-header-->
	<!--					return-object-->
	<!--					show-select-->
	<!--					v-model="selectedItems"-->
	<!--					:headers-->
	<!--					:height="$vuetify.display.height - 225"-->
	<!--					:items-length="pagination?.totalRecord || 0"-->
	<!--					:items-->
	<!--					:loading-->
	<!--					:items-per-page-text="$t('itemsPerPageText')"-->
	<!--					v-model:page="currentPage"-->
	<!--					v-model:items-per-page="itemPerPage"-->
	<!--					@update:page="(page:any) => {-->
	<!--						handlerPagination({page: page})-->
	<!--					}"-->
	<!--				>-->
	<!--					<template #top>-->
	<!--						<LogicUser-->
	<!--							-->
	<!--							:user-ids="summary ? summary.createdBys : []"-->
	<!--							#="{filteredUsers}"-->
	<!--						>-->
	<!--							<div class="d-flex flex-row align-center ga-2 px-2 pb-2">-->
	<!--								<div-->
	<!--									class="pt-2"-->
	<!--								>-->
	<!--									<v-select-->
	<!--										label="អ្នកបង្កើតបញ្ជី"-->
	<!--										chips-->
	<!--										min-width="200"-->
	<!--										max-width="500"-->
	<!--										multiple-->
	<!--										hide-details-->
	<!--										:items="filteredUsers"-->
	<!--										item-title="fullName"-->
	<!--										item-value="id"-->
	<!--										clearable-->
	<!--										v-model="filter.createdBys"-->
	<!--									>-->
	<!--										<template #item="{props, item}">-->
	<!--											<v-list-item-->
	<!--												class="border-b"-->
	<!--												v-bind="props"-->
	<!--											>-->
	<!--												<template #append>-->
	<!--													<v-avatar size="45">-->
	<!--														<UtilImage-->
	<!--															v-if="item.raw.avatarUrl"-->
	<!--															:cover="true"-->
	<!--															:src="item.raw.avatarUrl"-->
	<!--														/>-->
	<!--														<v-img-->
	<!--															v-else-->
	<!--															src="no-avatar.jpg"-->
	<!--														/>-->
	<!--													</v-avatar>-->
	<!--												</template>-->
	<!--											</v-list-item>-->
	<!--										</template>-->
	<!--									</v-select>-->
	<!--								</div>-->
	<!--								<v-responsive-->
	<!--									max-width="220"-->
	<!--									class="pt-2"-->
	<!--								>-->
	<!--									<v-select-->
	<!--										:items="categories"-->
	<!--										:label="$t('category')"-->
	<!--										item-value="id"-->
	<!--										hide-details-->
	<!--										clearable-->
	<!--										v-model="filter.categoryId"-->
	<!--									/>-->
	<!--								</v-responsive>-->
	<!--								<v-responsive-->
	<!--									max-width="220"-->
	<!--									class="pt-2"-->
	<!--								>-->
	<!--									<v-text-field-->
	<!--										:label="$t('search')"-->
	<!--										hide-details-->
	<!--										append-inner-icon="$search"-->
	<!--										v-model="filter.entryNumber"-->
	<!--										@keydown.enter="()=>{-->
	<!--										onFilter(filter);-->
	<!--										currentPage=1-->
	<!--									}"-->
	<!--									/>-->
	<!--								</v-responsive>-->
	<!--								<div class="pt-2">-->
	<!--									<v-btn-->
	<!--										:loading-->
	<!--										:disabled="loading"-->
	<!--										icon="$search"-->
	<!--										@click="onFilter(filter)"-->
	<!--									></v-btn>-->
	<!--								</div>-->
	<!--							</div>-->
	<!--						</LogicUser>-->
	<!--						<v-divider/>-->
	<!--					</template>-->
	<!--					<template #no-data>-->
	<!--						<UtilEmpty :text="$t('noData')"/>-->
	<!--					</template>-->
	<!--					<template #loading>-->
	<!--						<UtilLoading/>-->
	<!--					</template>-->
	<!--					<template #item.categoryId="{value}">-->
	<!--						<LogicEntryCategory-->
	<!--							:id="value"-->
	<!--							#default="{-->
	<!--							title,icon,color-->
	<!--						}"-->
	<!--						>-->
	<!--							<v-chip-->
	<!--								class="my-2"-->
	<!--								label-->
	<!--								size="small"-->
	<!--								:color="color"-->
	<!--								:text="title"-->
	<!--								:append-icon="icon"-->
	<!--							/>-->
	<!--						</LogicEntryCategory>-->
	<!--					</template>-->
	<!--					<template #item.entryNumber="{value, item}">-->
	<!--						<v-hover #default="{props, isHovering}">-->
	<!--							<b-->
	<!--								v-bind="props"-->
	<!--								:class="{'text-decoration-underline cursor-pointer text-primary':isHovering}"-->
	<!--								@click="detailEntry(item)"-->
	<!--							>{{ value }}</b>-->
	<!--						</v-hover>-->
	<!--						<div class="d-flex flex-row align-center ga-1">-->
	<!--							<v-chip-->
	<!--								v-if="item.castRemark"-->
	<!--								size="small"-->
	<!--								variant="flat"-->
	<!--								color="indigo"-->
	<!--							>{{ item.castRemark }}-->
	<!--							</v-chip>-->
	<!--							<span-->
	<!--								class="text-caption"-->
	<!--								v-if="item.castEntryNumber"-->
	<!--							>{{ item.castEntryNumber }}</span>-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #header.totalCount="{column}">-->
	<!--						<v-icon icon="$jewelry"/>-->
	<!--						<b>{{ column.title }}</b>-->
	<!--					</template>-->
	<!--					<template #item.totalCount="{value}">-->
	<!--						<v-chip-->
	<!--							color="primary"-->
	<!--							class="font-weight-bold"-->
	<!--						>x{{ value }}-->
	<!--						</v-chip>-->
	<!--					</template>-->
	<!--					<template #header.weightInit="{column}">-->
	<!--						<div class="d-flex flex-column align-center ga-1"><span>{{ column.title }}</span>-->
	<!--							<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #item.weightInit="{value}">-->
	<!--						<strong class="text-indigo">{{ formatNum(value, 'standard', 1) }}</strong>-->
	<!--					</template>-->
	<!--					<template #header.weightSpare="{column}">-->
	<!--						<div class="d-flex flex-column align-center ga-1"><span>{{ column.title }}</span>-->
	<!--							<v-icon icon="mdi-barley"/>-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #item.weightSpare="{value}">-->
	<!--						<span class="text-indigo-accent-2">{{ formatNum(value, 'standard', 1) }}</span>-->
	<!--					</template>-->
	<!--					<template #header.weightAdd="{column}">-->
	<!--						<div class="d-flex flex-column align-center ga-1"><span>{{ column.title }}</span>-->
	<!--							<v-icon icon="mdi-plus-circle"/>-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #item.weightAdd="{value}">-->
	<!--						<span class="text-indigo-accent-4">{{ formatNum(value, 'standard', 1) }}</span>-->
	<!--					</template>-->
	<!--					<template #header.weighReturn="{column}">-->
	<!--						<div class="d-flex flex-row justify-center align-center ga-1"><span>{{ column.title }}</span>-->
	<!--							<v-icon icon="mdi-reload-alert"/>-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #header.weightUpdate="{column}">-->
	<!--						<div class="d-flex flex-column align-center ga-1"><span>{{ column.title }}</span>-->
	<!--							<v-icon icon="mdi-arrow-bottom-left-thin-circle-outline"/>-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #item.weightUpdate="{value}">-->
	<!--						<strong>{{ formatNum(value, 'standard', 1) }}</strong>-->
	<!--					</template>-->
	<!--					<template #header.weightLoss="{column}">-->
	<!--						<div class="d-flex flex-column align-center ga-1 bg-error rounded pa-1"><span>{{-->
	<!--								column.title-->
	<!--							}}</span>-->
	<!--							<v-icon-->
	<!--								size="20"-->
	<!--								icon="mdi-alert"-->
	<!--							/>-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #header.debris="{column}">-->
	<!--						<v-chip-->
	<!--							color="orange"-->
	<!--							variant="flat"-->
	<!--						>{{ column.title }}-->
	<!--						</v-chip>-->
	<!--					</template>-->
	<!--					<template #item.weightLoss="{value,item}">-->
	<!--						<div>{{ item.castId }}</div>-->
	<!--						<span-->
	<!--							:class="value > 0 ? 'text-error' : ''"-->
	<!--						>-->
	<!--							{{ formatNum(Math.abs(value)) }}-->
	<!--						</span>-->
	<!--						<div-->
	<!--							v-if="value < 0"-->
	<!--							class="text-caption"-->
	<!--						>{{ $t('over') }}-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #header.updatedAt>-->
	<!--						<div>-->
	<!--							<v-btn-toggle-->
	<!--								density="compact"-->
	<!--								border-->
	<!--								mandatory-->
	<!--								divided-->
	<!--								color="indigo"-->
	<!--								v-model="userState"-->
	<!--							>-->
	<!--								<v-btn-->
	<!--									size="small"-->
	<!--									value="created"-->
	<!--									append-icon="$last"-->
	<!--									:text="$t('create')"-->
	<!--								/>-->
	<!--								<v-btn-->
	<!--									size="small"-->
	<!--									append-icon="mdi-check-circle-outline"-->
	<!--									value="updated"-->
	<!--									:text="$t('closable')"-->
	<!--								/>-->
	<!--							</v-btn-toggle>-->
	<!--						</div>-->
	<!--					</template>-->
	<!--					<template #item.updatedAt="{item}">-->
	<!--						<UtilUserCreatedByProfile-->
	<!--							:width="200"-->
	<!--							v-if="item[userState+'ByProfile']"-->
	<!--							:item="item[userState+'ByProfile']"-->
	<!--							:date="item[userState+'At']"-->
	<!--							:show-time-ago="true"-->
	<!--						/>-->
	<!--					</template>-->
	<!--					-->
	<!--					<template #footer.prepend>-->
	<!--						<div-->
	<!--							v-if="counts"-->
	<!--							class="d-flex flex-row align-center ga-1 pl-2"-->
	<!--						>-->
	<!--							<div-->
	<!--								class="border-e"-->
	<!--								v-for="count in counts"-->
	<!--							>-->
	<!--								<LogicEntryCategory-->
	<!--									:id="count.categoryId"-->
	<!--									#="{title}"-->
	<!--								>-->
	<!--									<span>{{ title }}:</span>-->
	<!--									<v-chip-->
	<!--										color="indigo"-->
	<!--										size="small"-->
	<!--										class="font-weight-bold mx-1"-->
	<!--									>-->
	<!--										{{ count.count }}-->
	<!--									</v-chip>-->
	<!--								-->
	<!--								</LogicEntryCategory>-->
	<!--							</div>-->
	<!--						</div>-->
	<!--						<button-->
	<!--							ref="refButton"-->
	<!--							@click="onFilter(filter)"-->
	<!--						></button>-->
	<!--						<v-spacer/>-->
	<!--					</template>-->
	<!--				-->
	<!--				</v-data-table-server>-->
	<!--			</UtilTableServer>-->
	<!--		</v-sheet>-->
	<!--		<v-card-->
	<!--			width="400"-->
	<!--			min-width="400"-->
	<!--			class="border ma-1 d-flex flex-column"-->
	<!--			rounded-->
	<!--		>-->
	<!--			<v-card-title class="pa-3 d-flex flex-row ga-3 text-subtitle-1">-->
	<!--				<v-badge-->
	<!--					color="error"-->
	<!--					:content="selectedItems.length"-->
	<!--				>-->
	<!--					<v-icon icon="mdi-list-box-outline"/>-->
	<!--				</v-badge>-->
	<!--				<span>{{ $t('total') + $t('entry') }}</span>-->
	<!--			</v-card-title>-->
	<!--			<v-divider/>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold">-->
	<!--				<div class="d-flex flex-row ga-2">-->
	<!--					<v-icon icon="mdi-necklace"/>-->
	<!--					<span>{{ $t('quantity') + $t('jw') }}:</span>-->
	<!--				</div>-->
	<!--				<v-chip class="font-weight-bold">{{ formatNum(sumArray(selectedItems, 'totalCount')) }}</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>-->
	<!--					<span>{{ $t('weightInit') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--					class="font-weight-bold text-body-1"-->
	<!--					color="indigo"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightInit')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 ">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-barley"/>-->
	<!--					<span>{{ $t('weightSpare') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--					color="indigo-accent-4"-->
	<!--					class="text-body-1 font-weight-bold"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightSpare')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 ">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-plus-circle"/>-->
	<!--					<span>{{ $t('weight') + $t('add') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--					class="text-body-1"-->
	<!--				>{{-->
	<!--						formatNum(sumArray(selectedItems, 'weightAddedMaterial') + sumArray(selectedItems, 'weightAddedStone'))-->
	<!--					}}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 ">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-shimmer"/>-->
	<!--					<span>{{ $t('remain') + $t('jeweller') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--				>{{-->
	<!--						formatNum(sumArray(selectedItems, 'weightRemainingMaterial') + sumArray(selectedItems, 'weightRemainingStone'))-->
	<!--					}}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 text-warning">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-tray-alert"/>-->
	<!--					<span>{{ $t('debris') + '♻' }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--					class="text-body-1 text-black"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightRemainingMaterialAudit')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold ">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-arrow-bottom-left-thin-circle-outline"/>-->
	<!--					<span>{{ $t('weightUpdate') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					color="indigo font-weight-bold"-->
	<!--					variant="text"-->
	<!--					class="text-body-1"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightUpdate')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3">-->
	<!--				<div class="d-flex flex-row ga-3 text-red">-->
	<!--					<v-icon icon="mdi-alert"/>-->
	<!--					<span>{{ $t('weightLoss') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="tonal"-->
	<!--					class="text-body-2 font-weight-bold"-->
	<!--					color="red"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightLoss')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<v-spacer/>-->
	<!--			<v-divider/>-->
	<!--			<v-card-actions>-->
	<!--				<v-btn-->
	<!--					:disabled="selectedItems.length == 0"-->
	<!--					height="50"-->
	<!--					variant="flat"-->
	<!--					append-icon="mdi-card-search"-->
	<!--					block-->
	<!--					text="preview"-->
	<!--					@click="dialog=true"-->
	<!--				-->
	<!--				/>-->
	<!--			</v-card-actions>-->
	<!--		</v-card>-->
	<!--	</div>-->
	<!--	<v-dialog-->
	<!--		v-model="dialog"-->
	<!--		width="auto"-->
	<!--		persistent-->
	<!--	>-->
	<!--		<EntryClearancePreview-->
	<!--			v-model:items="selectedItems"-->
	<!--			@close="onCloseDialog"-->
	<!--		/>-->
	<!--	</v-dialog>-->
	<!--	<v-dialog-->
	<!--		v-model="dialogComponent"-->
	<!--		width="auto"-->
	<!--	>-->
	<!--		<component-->
	<!--			:is="component"-->
	<!--			v-bind="eventAndProp.prop"-->
	<!--			v-on="eventAndProp.event"-->
	<!--		/>-->
	<!--	</v-dialog>-->
	
	
	<v-dialog
		v-model="dialog"
		persistent
		width="1000"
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