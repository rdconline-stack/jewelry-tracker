<script
	setup
	lang="ts"
>
import {useThrottleFn} from "@vueuse/core";
import type {Header} from "~/types/type";
import {ReportFilterDetail, ReportUtilPickJewellers} from "#components";

const route = useRoute();
const {currentRoute} = useRouter();

const filter = ref<any>(
	{
		search: null,
		entryCategoryId: null,
		jewellerIds: null,
	}
);

const height = ref(255);

const loading = ref<boolean>(false);

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
	},
	{
		title: $t('entry'),
		key: 'entryCategoryId',
		sortable: false,
		width: 150
	},
	{
		title: $t('material'),
		key: 'material',
		sortable: false,
		align: 'center'
	},
	
	{
		key: 'jewelryCode',
		title: $t('jewelry'),
		sortable: false
	},
	{
		title: $t('jeweller'),
		key: 'jewellerIds',
		sortable: false
	},
	{
		title: $t('weight') + $t('jeweller'),
		key: 'weightJeweller',
		sortable: false
	},
	{
		title: $t('weight') + $t('return'),
		key: 'weightUpdate',
		align: 'end',
		sortable: false,
		fixed: true
	},
	{
		title: $t('weight') + $t('add') + $t('stone'),
		sortable: false,
		key: 'weightAddedStone'
	},
	{
		title: $t('weight') + $t('return') + $t('stone'),
		key: 'weightRemainingStone',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('debris') + $t('average'),
		key: 'weightAverageDebris',
		align: 'center',
		sortable: false
	},
	{
		title: $t('loss') + $t('average'),
		key: 'weightAverageLoss',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		align: 'end'
	}
])

const items = ref<any[]>([
	{
		index: 1,
		entryCategoryId: 1,
		entryNumber: 'ENT21478',
		jewelryCode: 'RMN-3289-X023',
		grade: 'A1',
		jewellerIds: [
			76,
			124,
			132, 133
		],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 1236.7,
		weightUpdate: 1123.23,
		weightAddedStone: 12,
		weightRemainingStone: 1,
		weightAverageDebris: 0,
		weightAverageLoss: 23,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 2,
		entryCategoryId: 2,
		entryNumber: 'ENT21478',
		jewelryCode: 'RMN-3289-X023',
		grade: 'A1',
		jewellerIds: [
			126,
			127
		],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 870,
		weightUpdate: 870,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 12,
		weightAverageLoss: 6,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 3,
		entryCategoryId: 2,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [122],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 1236.7,
		weightUpdate: 1213.23,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 24.3,
		weightAverageLoss: 2,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 4,
		entryCategoryId: 3,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [130],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 307.1,
		weightUpdate: 307,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 12,
		weightAverageLoss: 6,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 3,
		entryCategoryId: 2,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [122],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 1236.7,
		weightUpdate: 1213.23,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 24.3,
		weightAverageLoss: 2,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 4,
		entryCategoryId: 3,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [130],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 307.1,
		weightUpdate: 307,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 12,
		weightAverageLoss: 6,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 3,
		entryCategoryId: 2,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [122],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 1236.7,
		weightUpdate: 1213.23,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 24.3,
		weightAverageLoss: 2,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 4,
		entryCategoryId: 3,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [130],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 307.1,
		weightUpdate: 307,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 12,
		weightAverageLoss: 6,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 3,
		entryCategoryId: 2,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [122],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 1236.7,
		weightUpdate: 1213.23,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 24.3,
		weightAverageLoss: 2,
		updatedAt: new Date('2024-08-05').toString()
	},
	{
		index: 4,
		entryCategoryId: 3,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [130],
		materialCode: 'K',
		netLevel: 70,
		weightJeweller: 307.1,
		weightUpdate: 320,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		weightAverageDebris: 12,
		weightAverageLoss: 6,
		updatedAt: new Date('2024-08-05').toString()
	}
]);

const dialog = ref(false)
const componentType = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {}
})

const onStaff = () => {
	filter.value.jewellerIds = []
	componentType.value = ReportUtilPickJewellers;
	eventAndProp.value = {
		prop: {},
		event: {
			filter: (event: any) => {
				if (event) {
					filter.value.jewellerIds = event;
					fetchData();
				}
				dialog.value = false
			}
		}
	}
	dialog.value = true
}

const onFilter = () => {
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
		fetchData()
	}
	dialog.value = false
}


const fetchData = async () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false
	}, 1200)
}
const throttleFilter = useThrottleFn(fetchData, 3640);
watch(
	() => route.query || currentRoute.value.name === 'report-loss',
	async query => {
		filter.value = await {...filter.value, ...query};
		await fetchData();
	}
)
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
	useUtil().testJson(item)
}
</script>

<template>
	<client-only>
		<teleport to="#report-detail">
			<dev-only>
				<div class="d-flex flex-row ga-1 align-center">
					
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
								v-model="filter.entryCategoryId"
								hide-details
								@click:clear="fetchData"
								multiple
								@focusout="fetchData"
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
							:jeweller-ids="filter.jewellerIds"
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
							@update:model-value="throttleFilter"
						/>
					</v-responsive>
					<v-btn
						@click="onFilter"
						variant="text"
						icon="mdi-sort-variant"
					/>
				</div>
			</dev-only>
		</teleport>
	</client-only>
	<dev-only>
		<v-data-table-server
			fixed-footer
			fixed-header
			hover
			:items-per-page-text="$t('itemsPerPageText')"
			:headers
			:loading
			:items
			:height="$vuetify.display.height - height"
			:items-length="items.length"
		>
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
						:variant="isHovering ? 'elevated' : undefined"
						elevation="0"
						v-bind="props"
						:border="isHovering || undefined"
						:class="{'font-weight-bold cursor-pointer text-body-2 bg-white': isHovering}"
						rounded
						class="pa-1"
						@click="viewEntry(item)"
					>
						<LogicEntryCategory
							:id="value"
							#default="{title, color}"
						>
							<div :class="`text-${color}-darken-2`">{{ title }}</div>
						</LogicEntryCategory>
						<div
							
							class="text-caption"
							:class="{' text-indigo text-decoration-underline': isHovering}"
						
						>#{{ item.entryNumber }}
						</div>
					</v-card>
				</v-hover>
			</template>
			
			<template #item.jewelryCode="{value, item}">
				<div class="text-indigo font-weight-bold">{{ value }}</div>
				<div class="text-caption">{{ $t('grade') }}: <b>{{ item.grade }}</b></div>
			</template>
			
			<template #item.material="{item}">
				<UtilMaterialView
					:code="item.materialCode"
					:level="item.netLevel"
				/>
			</template>
			
			<template #header.jewellerIds="{column}">
				<div class="d-flex flex-row ga-1">
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-account-wrench-outline"/>
				</div>
			</template>
			<template #item.jewellerIds="{value}">
				<ReportUtilJewellers
					class="my-1"
					:jeweller-ids="value"
				/>
			</template>
			
			<template #header.weightJeweller="{column}">
				<div class="d-flex flex-row ga-1">
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>
				</div>
			</template>
			<template #item.weightJeweller="{value}">
				<div>{{ formatNumber(value) }}</div>
			</template>
			
			<template #header.weightUpdate="{column}">
				<div class="d-flex flex-row ga-1 font-weight-bold text-indigo justify-end">
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-arrow-left-bottom"/>
				</div>
			</template>
			<template #item.weightUpdate="{value,item}">
				<v-badge
					color="white"
					floating
					class="mr-5"
				>
					<template #badge>
						<b> {{ formatNumber(Math.abs(balance(item.weightJeweller, value).num)) }}</b>
					</template>
					<div>
						<span
							v-if="balance(item.weightJeweller, value).num != 0"
							:class="`text-${balance(item.weightJeweller, value).color}`"
						>({{
								balance(item.weightJeweller, value).status
							}})
						</span>
						<span class="text-indigo font-weight-bold">{{ formatNumber(value) }}</span>
					</div>
				</v-badge>
			</template>
			
			<template #header.weightAddedStone="{column}">
				<div class="d-flex flex-row ga-1 ">
					<div class="text-purple-darken-1">(
						<v-icon
							size="13"
							icon="mdi-diamond-stone"
						/>
						)
					</div>
					<div>{{ column.title }}</div>
					<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>
				</div>
			</template>
			<template #item.weightAddedStone="{value}">
				<div>{{ formatNumber(value) }}</div>
			</template>
			
			<template #header.weightRemainingStone="{column}">
				<div class="d-flex flex-row ga-1 font-weight-bold justify-end">
					<div class="text-purple-darken-1">(
						<v-icon
							size="13"
							icon="mdi-diamond-stone"
						/>
						)
					</div>
					<div class="text-indigo">{{ column.title }}</div>
					<v-icon
						color="indigo"
						icon="mdi-arrow-left-bottom"
					/>
				</div>
			</template>
			<template #item.weightRemainingStone="{value}">
				<b class="text-indigo">{{ value }}</b>
			</template>
			
			<template #header.weightAverageDebris="{column}">
				<div class="d-flex flex-row ga-1 ">
					<div class="text-purple">{{ column.title }}</div>
					<v-icon
						color="purple"
						icon="mdi-dots-hexagon"
					/>
				</div>
			</template>
			<template #item.weightAverageDebris="{value}">
				<span class="text-purple">{{ value }}</span>
			</template>
			
			<template #header.weightAverageLoss="{column}">
				<div class="d-flex flex-row ga-1 justify-end">
					<div>{{ column.title }}</div>
					<v-icon
						icon="mdi-calculator-variant-outline"
					/>
				</div>
			</template>
			<template #item.weightAverageLoss="{value, item}">
				<v-chip density="compact">{{ value }}</v-chip>
				<div v-tooltip="$t('jeweller') + $t('average')">
					<v-icon icon="mdi-account"/>
					≈ &nbsp;<b class="text-error"> {{ formatNumber(value / item.jewellerIds.length) }}</b>
				</div>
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
				{{ filter }}
			</template>
		</v-data-table-server>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
		>
			<component
				:is="componentType"
				v-bind="eventAndProp.prop"
				v-on="eventAndProp.event"
			/>
		</v-dialog>
	</dev-only>
</template>

<style scoped>

</style>