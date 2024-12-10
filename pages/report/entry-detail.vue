<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {PrintEntry, ReportFilterDetail, ReportPrintEntryDetail, ReportUtilPickJewellers} from "#components";
import {useDebounceFn} from "@vueuse/core";

const route = useRoute();
const {currentRoute} = useRouter();

const url = ref<string>('/api/report/service/entry_detail_loss');
const itemsPerPage = ref(25);
const currentPage = ref(1);
const refBtn = ref()

const unit = ref('li');


const filter = ref<any>(
	{
		dateFilter: 'created_at',
		search: null,
		entryCategoryIds: null,
		jewellerIds: [],
		isNet: false,
	}
);

const height = ref(265);

const loading = ref<boolean>(false);

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 25
	},
	{
		title: $t('entry'),
		key: 'entryCategoryId',
		sortable: false,
		width: 200
	},
	// {
	// 	title: $t('material'),
	// 	key: 'material',
	// 	sortable: false,
	// 	align: 'center'
	// },
	
	{
		key: 'jewelryCode',
		title: $t('jewelry'),
		sortable: false,
		width: 200
	},
	{
		title: $t('jeweller'),
		key: 'jewellerIds',
		sortable: false
	},
	{
		title: $t('weightJeweller'),
		key: 'weightJeweller',
		sortable: false,
		width: 140
	},
	{
		title: $t('weight') + $t('return'),
		key: 'weightUpdate',
		align: 'end',
		sortable: false,
	},
	
	{
		title: $t('stone'),
		key: 'stone',
		sortable: false,
		align: 'center',
		children: [
			{
				title: $t('add'),
				key: 'weightAddedStone',
				sortable: false,
			},
			{
				title: $t('return'),
				key: 'weightRemainingStone',
				sortable: false,
				align: 'end',
			}
		]
	},
	
	{
		title: $t('material'),
		sortable: false,
		key: 'materials',
		align: 'center',
		children: [
			{title: $t('add'), key: 'weightAddedMaterial', sortable: false, width: 60},
			{title: $t('return'), key: 'weightRemainingMaterial', sortable: false, align: 'end', width: 60},
			{
				title: $t('debris'), key: 'weightRemainingMaterialAudit',
				align: 'end',
				sortable: false,
			},
		]
	},
	{
		title: $t('loss'),
		key: 'loss',
		sortable: false,
		align: 'center',
		children: [
			{
				title: $t('average'),
				key: 'weightLoss',
				sortable: false,
			},
			{
				title: $t('actual'),
				key: 'weightLossActual',
				sortable: false,
			},
			{
				title: $t('jewellerAverage'),
				key: 'jewellerAverage',
				sortable: false,
			},
		]
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		align: 'end',
		width: 200
	}
]);


const dialog = ref(false)
const componentType = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {}
});

const totalRecords = ref<number>(0)
const showGram = (quantityAsLi: number) => {
	if (quantityAsLi > 0) {
		return formatNumber(quantityAsLi / 26.666, "standard", 3) + 'g'
	}
	return formatNumber(quantityAsLi / 26.666, "standard", 3)
	
	
};

const refresh = () => {
	if (refBtn.value) {
		refBtn.value.click()
	}
}

const onStaff = () => {
	filter.value.jewellerIds = []
	componentType.value = ReportUtilPickJewellers;
	eventAndProp.value = {
		prop: {},
		event: {
			filter: (event: any) => {
				if (event) {
					filter.value.jewellerIds = event
					refresh();
				}
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
const onDetailEntry = (entryId: number) => {
// @loading="watchLoading"
	eventAndProp.value = {
		prop: {item: {id: entryId}},
		event: {close: () => dialog.value = false}
	}
	componentType.value = PrintEntry;
	dialog.value = true;
}

const onFiltered = () => {
	componentType.value = ReportFilterDetail;
	eventAndProp.value = {
		prop: {},
		event: {
			update: updateFilter
		}
	}
	dialog.value = true
}
const updateFilter = (event: any) => {
	if (event) {
		filter.value = {...filter.value, ...event};
		refresh();
	}
	dialog.value = false
}
const throttleSearch = useDebounceFn(refresh, 1200)

const balance = (weightEarly: number, weightUpdate: number) => {
	const num = weightEarly - weightUpdate;
	let color: string;
	let status: string;
	if (num > 0) {
		color = 'red';
		status = 'បាត់';
	} else if (num < 0) {
		color = 'indigo'
		status = 'លើស'
	} else {
		color = '';
		status = ''
	}
	return {
		num,
		color,
		status
	};
}

const viewEntry = (item: any) => {
	// useUtil().testJson(item)
	onDetailEntry(item.entryId)
}
const printReport = () => {
	componentType.value = ReportPrintEntryDetail;
	eventAndProp.value = {
		prop: {
			filter: filter.value,
			limit: totalRecords.value
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
onMounted(() => {
	watch(
		() => route.query || currentRoute.value.name === 'report-entry-detail',
		async query => {
			filter.value = await {...filter.value, ...query};
			await refresh();
		}
	)
})
</script>

<template>
	<client-only>
		<teleport to="#report-detail">
			<div class="d-flex flex-row ga-1 align-center">
				<v-btn-toggle
					density="compact"
					border
					divided
					variant="flat"
					mandatory
					v-model="filter.dateFilter"
					@update:model-value="refresh"
				>
					<v-btn
						color="orange-darken-1"
						:text="$t('createdAt')"
						value="created_at"
					></v-btn>
					<v-btn
						color="orange-darken-1"
						:text="$t('acceptedAt')"
						value="updated_at"
					></v-btn>
					<v-btn
						color="success"
						:text="$t('closedAt')"
						value="closed_at"
					></v-btn>
				</v-btn-toggle>
				<v-btn-toggle
					density="compact"
					border
					divided
					mandatory
					v-model="unit"
				>
					<v-btn
						text="gram"
						value="gram"
					></v-btn>
					<v-btn
						text="li"
						value="li"
					></v-btn>
				</v-btn-toggle>
				<v-checkbox
					v-model="filter.isNet"
					@update:model-value="refresh"
					label="24K"
					class="ma-0 pa-0 font-weight-bold"
					color="indigo"
					density="comfortable"
					hide-details
				></v-checkbox>
				<v-responsive
					min-width="200"
				>
					
					<LogicEntryCategory #default="{categories}">
						<v-select
							:items="categories || []"
							item-value="id"
							density="comfortable"
							variant="outlined"
							clearable
							chips
							:placeholder="$t('entry')"
							v-model="filter.entryCategoryIds"
							hide-details
							@click:clear="refresh"
							multiple
							@focusout="refresh"
						/>
					</LogicEntryCategory>
				</v-responsive>
				<v-responsive
					min-width="180"
				>
					<ReportUtilJewellers
						@click="onStaff"
						:placeholder="$t('pick') + $t('jeweler')"
						class="text-caption cursor-pointer"
						:jeweller-ids="(filter.jewellerIds || [])"
					/>
				</v-responsive>
				<v-responsive
					min-width="200"
				>
					<v-text-field
						:loading
						density="comfortable"
						variant="outlined"
						append-inner-icon="mdi-magnify"
						:placeholder="$t('search')"
						v-model="filter.search"
						hide-details
						@update:model-value="throttleSearch"
					/>
				</v-responsive>
				<v-btn
					@click="onFiltered"
					variant="text"
					icon="mdi-sort-variant"
				/>
				<v-btn
					@click="printReport"
					variant="text"
					icon="mdi-printer"
				/>
			</div>
		</teleport>
	</client-only>
	<UtilTableServer
		:item-per-page="itemsPerPage"
		:url
		v-model:total="totalRecords"
		#default="{items, loading, pagination, handlerPagination, summary, onFilter}"
	>
		<v-data-table-server
			v-model:page="currentPage"
			v-model:items-per-page="itemsPerPage"
			fixed-footer
			fixed-header
			hover
			density="compact"
			class="text-body-2"
			:headers
			:items-per-page-text="$t('itemsPerPageText')"
			:loading
			:items
			:items-length="pagination?.totalRecord || 0"
			:height="$vuetify.display.height - height"
			@update:itemsPerPage="handlerPagination({limit: $event})"
			@update:page="handlerPagination({page: $event})"
			@update:sortBy="handlerPagination({sortBy: $event})"
		>
			<template #loading>
				<v-skeleton-loader type="list-item-two-line@3"></v-skeleton-loader>
			</template>
			<template #no-data>
				<UtilEmpty :text="$t('noData')"/>
			</template>
			<template #item.index="{value}">
				<b>{{ value }}.</b>
			</template>
			
			<template #header.entryCategoryId="{column}">
				<div class="d-flex flex-row ga-1 align-center">
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-list-box"/>
				</div>
			</template>
			<template #item.entryCategoryId="{value,item}">
				<v-hover #default="{isHovering, props}">
					<v-card
						elevation="0"
						v-bind="props"
						:class="{'font-weight-bold cursor-pointer text-body-2': isHovering}"
						rounded
						class="pa-1 my-2"
						@click="viewEntry(item)"
					>
						<LogicEntryCategory
							:id="value"
							#default="{title, color}"
						>
							<div
								:class="`text-${color}-darken-2`"
								class="text-body-2 font-weight-bold"
							>{{ title }}
							</div>
						</LogicEntryCategory>
						<div
							
							class="text-caption"
							:class="{' text-indigo text-decoration-underline font-weight-bold': isHovering}"
						
						>#{{ item.entryNumber }}
						</div>
					</v-card>
				</v-hover>
			</template>
			
			<template #item.jewelryCode="{value, item}">
				<div class="text-indigo font-weight-bold">{{ value }}</div>
				<div class="text-caption">
					{{ $t('grade') }}: <b>{{ item.grade }}</b>
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</div>
			</template>
			
			<!--			<template #item.material="{item}">-->
			<!--				<UtilMaterialView-->
			<!--					:code="item.materialCode"-->
			<!--					:level="item.netLevel"-->
			<!--				/>-->
			<!--			</template >-->
			
			<template #header.jewellerIds="{column}">
				<div class="d-flex flex-row justify-center">
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-account-wrench-outline"/>
				</div>
			</template>
			<template #item.jewellerIds="{value}">
				<ReportUtilJewellers
					class="my-1"
					:jeweller-ids="(value || [])"
				/>
			</template>
			
			<template #header.weightJeweller="{column}">
				<div class="d-flex flex-row">
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>
				</div>
			</template>
			<template #item.weightJeweller="{value}">
				<div v-if="unit==='li'">{{ formatNumber(value) }}</div>
				<div v-else>{{ showGram(value) }}</div>
			</template>
			
			<template #header.weightUpdate="{column}">
				<div class="fill-height d-flex flex-row align-center border-e font-weight-bold text-indigo justify-center">
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-arrow-left-bottom"/>
				</div>
			</template>
			<template #item.weightUpdate="{value,item}">
				<div
					class="d-flex flex-column align-end justify-center border-e fill-height px-2"
					v-if="unit=='li'"
				>
					<div class="text-indigo font-weight-bold text-body-1">{{ formatNumber(value) }}</div>
					<div
						v-if="balance(item.weightJeweller, value).num != 0"
						class="text-caption"
					>
						<span>{{ balance(item.weightJeweller, value).status }}:</span>
						<span :class="`text-${balance(item.weightJeweller, value).color}`">
							{{ formatNumber(Math.abs(balance(item.weightJeweller, value).num)) }}
						</span>
					</div>
				</div>
				<div
					class="d-flex flex-column align-end justify-center border-e fill-height px-2"
					v-else
				>
					<div class="text-indigo font-weight-bold text-body-1">{{ showGram(value) }}</div>
					<div
						v-if="balance(item.weightJeweller, value).num != 0"
						class="text-caption"
					>
						<span>{{ balance(item.weightJeweller, value).status }}:</span>
						<span :class="`text-${balance(item.weightJeweller, value).color}`">
							{{ showGram(Math.abs(balance(item.weightJeweller, value).num)) }}
						</span>
					</div>
				</div>
			</template>
			
			<template #header.weightAddedStone="{column}">
				<div class="d-flex flex-row justify-center ">
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>
				</div>
			</template>
			<template #item.weightAddedStone="{value}">
				<div v-if="unit==='li'">{{ formatNumber(value) }}</div>
				<div v-else>{{ showGram(value) }}</div>
			</template>
			
			<template #header.weightRemainingStone="{column}">
				<div class="d-flex flex-row font-weight-bold justify-center">
					<div class="text-indigo">{{ column.title }}</div>
					<v-icon
						color="indigo"
						icon="mdi-arrow-left-bottom"
					/>
				</div>
			</template>
			<template #item.weightRemainingStone="{value}">
				<b
					class="text-indigo"
					v-if="unit=='li'"
				>{{ value }}</b>
				<b
					class="text-indigo"
					v-else
				>{{ showGram(value) }}</b>
			</template>
			
			<template #header.weightAddedMaterial="{column}">
				<div class="d-flex flex-row justify-center border-s">
					<span>{{ column.title }}</span>
					<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>
				</div>
			</template>
			<template #item.weightAddedMaterial="{value}">
				<div
					class="d-flex justify-end"
					v-if="unit=='li'"
				>{{ formatNumber(value) }}
				</div>
				<div
					class="d-flex justify-end"
					v-else
				>{{ showGram(value) }}
				</div>
			</template>
			
			<template #header.weightRemainingMaterial="{column}">
				<div class="d-flex flex-row font-weight-bold justify-center">
					<div class="text-indigo">{{ column.title }}</div>
					<v-icon
						color="indigo"
						icon="mdi-arrow-left-bottom"
					/>
				</div>
			</template>
			<template #item.weightRemainingMaterial="{value}">
				<b
					class="text-indigo"
					v-if="unit=='li'"
				>{{ value }}</b>
				<b
					class="text-indigo"
					v-else
				>{{ showGram(value) }}</b>
			</template>
			
			<template #header.weightRemainingMaterialAudit="{column}">
				<div class="border-e fill-height d-flex align-center justify-center">
					<span class="text-purple">{{ column.title }}</span>
					<v-icon
						color="purple"
						icon="mdi-dots-hexagon"
					/>
				</div>
			</template>
			<template #item.weightRemainingMaterialAudit="{value, item}">
				<div class="border-e fill-height">
					<ReportUtilWeight
						v-model:unit="unit"
						color="purple"
						:bold="true"
						:weight="value"
						:percent="item.remainingAuditPercent"
					/>
				</div>
			</template>
			
			<template #header.jewellerAverage>
				<div class="d-flex flex-row justify-center fill-height border-e">
					<div>{{ $t('jeweller') }}</div>
				</div>
			</template>
			<template #item.jewellerAverage="{item}">
				<div class="border-e fill-height">
					<ReportUtilWeight
						v-model:unit="unit"
						color="purple"
						:bold="true"
						:weight="item.weightLossActual / item.jewellerCount"
						:percent="(item.weightLossActual / item.weightRemainingMaterialAudit / item.jewellerCount)"
					/>
				</div>
			</template>
			
			<template #header.loss="{column}">
				<div class="d-flex flex-row justify-center fill-height align-center">
					<div>{{ column.title }}</div>
					<v-icon
						icon="mdi-calculator-variant-outline"
					/>
				</div>
			</template>
			<template #item.weightLoss="{value, item}">
				<ReportUtilWeight
					v-model:unit="unit"
					:weight="value"
					:percent="item.lossPercent"
				/>
			</template>
			<template #item.weightLossActual="{value, item}">
				<ReportUtilWeight
					v-model:unit="unit"
					:weight="value"
					:percent="item.lossActualPercent"
				/>
			</template>
			
			<template #item.updatedAt="{value}">
				<div class="d-flex justify-end">
					<UtilDateView
						format="DD/MM/YY hh:mm A"
						:date="value"
					/>
				</div>
			</template>
			
			<template #footer.prepend>
				<div
					v-if="summary"
					class="d-flex flex-row align-center"
				>
					<template v-if="unit=='li'">
						<div>{{ $t('jeweller') }} :
							<v-chip> {{ formatNumber(summary.weightJeweller) }}</v-chip>
						</div>
						<div>,{{ $t('return') }} :
							<v-chip
								variant="elevated"
								color="indigo"
							> {{ formatNumber(summary.weightUpdate) }}
							</v-chip>
						</div>
						<div>,{{ $t('add') + $t('stone') }} :
							<v-chip
								density="comfortable"
							> {{ formatNumber(summary.weightAddedStone) }}
							</v-chip>
						</div>
						<div>,{{ $t('return') + $t('stone') }} :
							<v-chip
								variant="elevated"
								color="indigo"
							> {{ formatNumber(summary.weightRemainingStone) }}
							</v-chip>
						</div>
						<div>,{{ $t('add') + $t('material') + $t('average') }} :
							<v-chip
								density="comfortable"
							> {{ formatNumber(summary.weightAddedStone) }}
							</v-chip>
						</div>
						<div>,{{ $t('return') + $t('material') + $t('average') }} :
							<v-chip
								variant="elevated"
								color="indigo"
							> {{ formatNumber(summary.weightRemainingStone) }}
							</v-chip>
						</div>
					</template>
					<template v-if="unit=='gram'">
						<div>{{ $t('jeweller') }} :
							<v-chip> {{ showGram(summary.weightJeweller) }}</v-chip>
						</div>
						<div>,{{ $t('return') }} :
							<v-chip
								variant="elevated"
								color="indigo"
							> {{ showGram(summary.weightUpdate) }}
							</v-chip>
						</div>
						<div>,{{ $t('add') + $t('stone') }} :
							<v-chip
								density="comfortable"
							> {{ showGram(summary.weightAddedStone) }}
							</v-chip>
						</div>
						<div>,{{ $t('return') + $t('stone') }} :
							<v-chip
								variant="elevated"
								color="indigo"
							> {{ showGram(summary.weightRemainingStone) }}
							</v-chip>
						</div>
						<div>,{{ $t('add') + $t('material') + $t('average') }} :
							<v-chip
								density="comfortable"
							> {{ showGram(summary.weightAddedStone) }}
							</v-chip>
						</div>
						<div>,{{ $t('return') + $t('material') + $t('average') }} :
							<v-chip
								variant="elevated"
								color="indigo"
							> {{ showGram(summary.weightRemainingStone) }}
							</v-chip>
						</div>
					</template>
				</div>
				<v-spacer/>
				<div class="d-flex flex-row align-center justify-end ga-1">
					<div>{{ $t('debris') + $t('average') }}:</div>
					<ReportUtilWeight
						v-model:unit="unit"
						:weight="summary?.weightRemainingMaterialAudit"
						:percent="summary?.remainingAuditPercent"
						:bold="true"
						color="purple"
					/>
					<div>{{ $t('loss') + $t('average') }}:</div>
					<ReportUtilWeight
						v-model:unit="unit"
						:weight="summary?.weightLoss"
						:percent="summary?.lossPercent"
						:bold="true"
					/>
				</div>
				<v-spacer/>
			</template>
		</v-data-table-server>
		<button
			class="d-none"
			ref="refBtn"
			@click="onFilter(filter)"
		></button>
	</UtilTableServer>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		>
			<!--			in case entry component-->
			<!--			<template #entry>-->
			<!--				<div-->
			<!--					class="pl-5 text-error"-->
			<!--					v-if="selectedItem"-->
			<!--				>-->
			<!--					<v-icon icon="mdi-timetable"/>-->
			<!--					{{ selectedItem.entryNumber }}-->
			<!--				</div>-->
			<!--			</template>-->
		</component>
	</v-dialog>
</template>

<style scoped>

</style>