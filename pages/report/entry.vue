<script setup lang="ts">
import type {EntryWithWeight} from "~/types/report";
import type {Header} from "~/types/type";
import {calculateDuration} from "~/types/util";
import {useSum} from "@vueuse/math";

defineProps<{ filter: any }>()
const dialog = ref(false);
const summary = shallowRef<any>({})
const headers: Header[] = [
	{
		title: $t('index'),
		key: 'index',
		width: 30,
		sortable: false,
		align: 'center'
	},
	{
		title: $t('type'),
		key: 'categoryId',
		width: 120
	},
	{
		title: $t('entry'),
		key: 'entryNumber',
	},
	{
		title: $t('photo'),
		key: 'photoUrls',
		align: 'center',
		width: 100,
		sortable: false
	},
	{
		title: $t('createdBy'),
		key: 'createdBy',
		align: 'center',
		fixed: true
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		align: 'center',
		width: 200
	},
	{
		title: $t('duration'),
		key: 'duration',
		align: 'center',
		width: 100,
		value: (item: EntryWithWeight) => {
			if (item.updatedAt) {
				return calculateDuration(new Date(item.createdAt), new Date(item.updatedAt)).displayDate.value
			}
			return null
		},
		sortable: false
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		align: 'center',
		width: 200
	},
	{
		title: $t('weightInit'),
		key: 'weightInit',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('weightJeweller'),
		key: 'weightJeweller',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('weightSpare'),
		key: 'weightSpare',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('add'),
		key: 'add',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('remain'),
		key: 'remain',
		align: 'center',
		width: 120,
		sortable: false
	},
	{
		title: $t('weightUpdate'),
		key: 'weightUpdate',
		align: 'end',
		sortable: false,
		value: (item: EntryWithWeight) => {
			return item.weightLoss;
		}
	},

]


const items = ref<EntryWithWeight[]>([
	{
		index: 1,
		categoryId: 1,
		entryId: 15,
		entryNumber: 'ENT00012',
		materialCode: null,
		netLevel: null,
		photoUrls: [],
		weightInit: 1000,
		weightJeweller: 1000,
		jewelryIds: [5, 6],
		add: 100,
		remain: 200,
		weightSpare: 0,
		weightLoss: 10,
		weightUpdate: 860,
		createdBy: 57,
		createdAt: `Fri May 22 2024 10:29:38 GMT+0700 (Indochina Time)`,
		updatedAt: `Fri May 23 2024 17:29:38 GMT+0700 (Indochina Time)`,
	},
	{
		index: 2,
		categoryId: 2,
		entryId: 16,
		entryNumber: 'ENT00013',
		materialCode: 'K',
		netLevel: 50,
		photoUrls: [],
		remain: 90,
		jewelryIds: [5, 7],
		add: 160,
		weightInit: 2809,
		weightJeweller: 2809,
		weightSpare: 0,
		weightLoss: 60,
		weightUpdate: 2700,
		createdBy: 59,
		createdAt: `Fri May 22 2024 12:00:38 GMT+0700 (Indochina Time)`,
	}, {
		index: 3,
		categoryId: 3,
		entryId: 16,
		entryNumber: 'ENT00014',
		materialCode: 'K',
		netLevel: 50,
		photoUrls: [],
		remain: 0,
		add: 0,
		jewelryIds: [14, 50, 45, 67],
		weightInit: 503,
		weightSpare: 0,
		weightJeweller: 503,
		weightLoss: 20,
		weightUpdate: 450,
		createdBy: 20,
		createdAt: `Fri May 22 2024 12:00:38 GMT+0700 (Indochina Time)`,
	},
	{
		index: 4,
		categoryId: 3,
		entryId: 16,
		entryNumber: 'ENT00014',
		materialCode: 'K',
		netLevel: 50,
		photoUrls: [],
		remain: 0,
		add: 0,
		jewelryIds: [14, 50, 45, 67],
		weightInit: 5098,
		weightSpare: 0,
		weightJeweller: 5098,
		weightLoss: 289,
		weightUpdate: 4809,
		createdBy: 20,
		createdAt: `Fri May 22 2024 12:00:38 GMT+0700 (Indochina Time)`,
	}
]);
const loading = ref(false);
const total = (fieldName: string) => useSum(items.value.map((element: any) => element[fieldName])).value;
const fetchData = () => {
	loading.value = true;
	summary.value = {
		init: total('weightInit'),
		jeweller: total('weightJeweller'),
		spare: total('weightSpare'),
		add: total('add'),
		remain: total('remain'),
		loss: total('weightLoss'),

	}
	setInterval(() => {
		loading.value = false
	}, 700)
}
const colorWarn = (percent: number) => {
	if (percent < 1.5) {
		return 'success';
	} else if (percent < 3) {
		return 'primary';
	} else if (percent < 5) {
		return 'warning';
	} else {
		return 'red'
	}
}
const detail = (event: any, body: any) => {
	const jewelryIds: number[] = body.item.jewelryIds;
	if (jewelryIds && jewelryIds.length > 0) {
		navigateTo({
			name: 'report-jewelry',
			query: {
				jewelryIds: jewelryIds
			}
		})
	}
}
const chartSummary = () => {
	dialog.value = true
}
onMounted(() => {
	useStaff().list();
	useEntryCategory().list();
	fetchData();
})
</script>

<template>
	<div>
		<v-data-table-server
			hover
			height="670"
			:headers="headers"
			:items="<EntryWithWeight[]>items"
			:items-length="items.length"
			:loading="loading"
			:items-per-page-text="$t('itemsPerPageText')"
			sticky
			@click:row="detail"
		>
			<template #footer.prepend>
				<div class="mx-4 d-flex align-center cursor-pointer">
					<v-btn
						variant="tonal"
						:text="$t('summary')"
						append-icon="mdi-chart-pie"
						class="mr-2"
						:loading="loading"
						:disabled="loading"
						@click="chartSummary"
					/>
					{{ $t('total') + $t('weight') }}៖
					<span>{{ $t('weightInit') }}: </span><b class="text-indigo-darken-4">{{ total('weightInit') }}
					&nbsp;</b>
					<span> | <v-icon color="success" icon="mdi-account-clock"/>{{ $t('weightJeweller') }}: </span>
					<b>{{ total('weightJeweller') }} &nbsp;</b>
					<span> | <v-icon color="warning" icon="mdi-text-box-minus-outline"/>{{ $t('weightSpare') }}: </span>
					<b>{{ total('weightSpare') }} &nbsp;</b>
					<span> | <v-icon color="indigo" icon="$sortAsc"/>{{ $t('add') }}: </span> <b>{{ total('add') }}
					&nbsp; </b>
					<span> | <v-icon color="indigo" icon="$sortDesc"/>{{ $t('remain') }}: </span>
					<b>{{ total('remain') }} &nbsp; </b>
					<span> | <v-icon color="error" icon="mdi-alert-box-outline"/>{{ $t('loss') }}: </span> <b
					class="text-error">{{ total('weightLoss') }} </b> &nbsp;
					<v-chip size="small" class="font-weight-bold"
							:color="colorWarn(total('weightLoss') / (total('weightInit') + total('add')) * 100)">
						{{ (total('weightLoss') / (total('weightInit') + total('add')) * 100).toFixed(2) }} %
					</v-chip>
				</div>
			</template>
			<template #loading>
				<v-skeleton-loader
					type="list-item@2"
				></v-skeleton-loader>
			</template>
			<template #no-data>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</template>
			<template #item.categoryId="{value}">
				<LogicEntryCategory :id="value" #="{title, icon, color}">
					<v-chip
						size="small"
						class="font-weight-bold"
						variant="elevated"
						label
						:text="title"
						:append-icon="icon"
						:color="color"
					/>
				</LogicEntryCategory>
			</template>
			<template #item.entryNumber="{value, item}">
				<div class="d-flex flex-column pa-1">
					<div class="font-weight-bold">{{ value }}</div>
					<div v-if="item.materialCode">
						{{ item.materialCode }}
						-
						{{ item.netLevel }}%
					</div>
				</div>
			</template>
			<template #item.createdBy="{value}">
				<LogicStaff :id="value" #="{fullName, avatarUrl}">
					<v-card width="230" border elevation="0"
							class="pa-2 my-1 d-flex flex-row align-center justify-space-between">
						<v-avatar size="40">
							<UtilImage
								:src="avatarUrl"
							/>
						</v-avatar>
						<div class="text-right flex-fill">{{ fullName }}</div>
					</v-card>
				</LogicStaff>
			</template>
			<template #item.createdAt="{value}">
				<UtilDateView
					class="text-caption"
					:date="value"
					:show-day="true"
					format="DD/MM/YYYY hh:mm a"
				/>
			</template>
			<template #item.updatedAt="{value}">
				<UtilDateView
					v-if="value"
					class="text-caption"
					:date="value"
					:show-day="true"
					format="DD/MM/YYYY hh:mm a"
				/>
			</template>
			<template #item.weightInit="{value}">
				<span class="font-weight-bold text-indigo-darken-4">
					{{ value }}
				</span>
			</template>
			<template #item.weightUpdate="{item, value}">
				<div class="d-flex flex-column align-end ga-1 py-1">
					<div class="font-weight-bold text-success">{{ item.weightUpdate }}</div>
					<div v-if="value" class="d-flex flex-row">{{ $t('loss') }}:
						<v-sheet min-width="35" class="text-error text-right">{{ value }}</v-sheet>
					</div>
					<div v-if="value" class="d-flex flex-row">{{ $t('percent') }}:
						<v-sheet
							min-width="35"
							:class="[`text-${colorWarn(value / (item.weightJeweller + item.add )  * 100)}`, 'font-weight-bold text-right text-caption']"
						>
							{{ ((value / (item.weightJeweller + item.add)) * 100).toFixed(1) }}%
						</v-sheet>
					</div>
				</div>
			</template>
		</v-data-table-server>
	</div>
	<div>
		<v-dialog
			v-model="dialog"
			no-click-animation
			width="auto"
		>
			<ReportEntrySummary
				:summary="summary"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>