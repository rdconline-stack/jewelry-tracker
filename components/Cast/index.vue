<script setup lang="ts">
import type {Header} from "~/types/type";
import type {ListCast} from "~/types/cast";
import {statuesWax} from "~/types/utilities-filter";
import {getTotalProgress} from "~/types/util";
import type {GroupAction} from "~/types/action";

import {CastActionPrint, UtilAskToDelete, CastFormAccept} from "#components";


const filterState = useState('filterCasting');
const loading = defineModel<boolean>();
const dialog = ref(false);
const componentType = shallowRef();
const propAndEvent = shallowRef({
	prop: {},
	event: {}
})
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('entryNumber'),
		key: 'entry',
		sortable: false,
		width: 100

	},
	{
		title: $t('material'),
		key: 'material',
		width: 120
	},
	{
		title: $t('createdBy'),
		key: 'createdBy',
		width: 150,
		sortable: false
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
	},
	{
		title: $t('updatedBy'),
		key: 'updatedBy',
		width: 150,
		sortable: false
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		fixed: true
	},
	{
		title: $t('wax'),
		key: 'weightWax',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('estimate'),
		key: 'weightEstimate',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('actual'),
		key: 'weightActual',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('result'),
		key: 'weightResult',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('clean'),
		key: 'weightClean',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('shake'),
		key: 'weightShake',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('root'),
		key: 'weightRoot',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('jewelry'),
		key: 'weightJewelry',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('jewelryInfo'),
		key: 'detail',
		align: 'end',
		sortable: false
	},
	{
		title: $t('status'),
		key: 'status',
		align: 'center',
		sortable: true,
		width: 80
	},
	{
		title: $t('action'),
		key: 'action',
		align: 'end',
		sortable: false,
		width: 50
	}
]);

const actions: GroupAction<ListCast>[] = [

	{
		title: $t('transaction'),
		icon: 'mdi-transit-connection',
		onChange(item: ListCast) {
			console.log(item)
		}
	},
	{
		title: $t('print'),
		icon: 'mdi-printer',
		onChange(item: ListCast) {
			componentType.value = CastActionPrint;
			propAndEvent.value = {
				prop: {},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('delete'),
		icon: 'mdi-delete-clock',
		cover(item: ListCast) {
			return (item.status === 'casted' || item.status === 'cut' || item.status === 'deleted')
		},
		onChange(item: ListCast) {
			componentType.value = UtilAskToDelete;
			propAndEvent.value = {
				prop: {
					type: 'error',
					text: $t('areYouSure') + $t('delete') + '?' + ' ' + item.entryNumber
				},
				event: {
					confirm: onCancel(item),
					disprove: () => {
						dialog.value = false
					}
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('deleteCasted'),
		icon: 'mdi-fire-alert',
		cover(item: ListCast) {
			return (item.status === 'setupWax' || item.status === 'deleted')
		},
		disable(item: ListCast) {
			return (item.status === 'cut')
		},
		onChange(item: ListCast) {
			componentType.value = UtilAskToDelete;
			propAndEvent.value = {
				prop: {
					type: 'error',
					text: $t('areYouSure') + $t('delete') + '?' + ' ' + item.entryNumber
				},
				event: {
					confirm: onCancel(item),
					disprove: () => {
						dialog.value = false
					}
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('edit'),
		icon: 'mdi-pencil-box-outline',
		cover(item: ListCast) {
			return (item.status === 'casted' || item.status === 'cut' || item.status === 'deleted')
		},
		onChange(item: ListCast) {
			console.log(item)
		}
	},
	{
		title: $t('acceptCast'),
		icon: 'mdi-arrow-down-circle',
		cover(item: ListCast) {
			return (item.status === 'casted' || item.status === 'cut' || item.status === 'deleted')
		},
		onChange(item: ListCast) {
			componentType.value = CastFormAccept;
			propAndEvent.value = {
				prop: {
					item: item,
					icon: 'mdi-arrow-down-circle'
				},
				event: {
					close: (event: any) => {
						console.log(event);
						dialog.value = false
					}
				}
			}
			dialog.value = true
		}
	},
]

const statusMap = ref<any>({})
statuesWax.map((item: any) => {
	statusMap.value[item.value] = item;
})
const serverItems = ref<ListCast[]>([]);

const fetchItem = async () => {
	loading.value = true;
	const res = await useCast().listCast();
	if (res) {
		serverItems.value = res;
	}
	loading.value = false;
}
const detail = (item: ListCast) => {
	navigateTo({
		name: `cast-detail`,
		query: {
			id: item.id,
			number: item.number,
			entry: item.entryNumber
		}
	})
}
const onCancel = (item: ListCast) => {
	dialog.value = false;
}
const onCancelCast = (item: ListCast) => {
	console.log('Ask to cancel cast?', item);
}
const closeDialog = (event: any) => {
	console.log('event')
	if (event){

	}
	dialog.value = false;
}
defineExpose({
	fetchItem
})
</script>

<template>
	<v-data-table
		:headers="headers"
		:height="$vuetify.display.height - 185"
		:items-per-page-text="$t('itemsPerPageText')"
		:items="serverItems"
		:loading="loading"
		class="font-weight-bold"
		fixed-footer
		fixed-header
		hover
	>
		<template #no-data>
			<UtilEmpty
				:text="$t('noData')"
			/>
		</template>
		<template #loading>
			<v-skeleton-loader
				type="list-item-avatar-three-line@2"
			/>
		</template>
		<template #footer.prepend>
			{{ filterState }}
			<v-spacer/>
		</template>


		<template #item.entry="{item}">
			<div class="d-flex flex-column align-start my-2 ga-1">
				<v-chip
					border
					rounded
					class="font-weight-bold"
					:class="item.status=== 'deleted'? 'text-decoration-line-through': ''"
					variant="tonal"
					color="indigo"
				>
					{{ item.number }}
				</v-chip>
				<div
					:class="item.status=== 'deleted'? 'text-decoration-line-through': ''"
				>{{ item.entryNumber }}
				</div>
			</div>
		</template>
		<template #item.material="{item}">
			<UtilMaterialView
				v-if="item.materialCode"
				:code="item.materialCode"
				:level="<number>item.netLevel"
			/>
		</template>
		<template #item.createdBy="{value}">
			<LogicStaff :id="value" #="{fullName, avatarUrl}">
				<v-card width="150" border elevation="0"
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
				class="text-indigo-darken-3"
				:date="value"
				:show-day="true"
				format="DD/MM/YY hh:mm A"
			/>
		</template>
		<template #item.updatedBy="{value}">
			<LogicStaff v-if="value" :id="value" #="{fullName, avatarUrl}">
				<v-card width="150" border elevation="0"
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
		<template #item.updatedAt="{value}">
			<UtilDateView
				v-if="value"
				class="text-orange-darken-3"
				:date="value"
				:show-day="true"
				format="DD/MM/YY hh:mm A"
			/>
		</template>
		<template #item.weightWax="{value}">
			<span class="text-orange-darken-3">{{ value }}</span>
		</template>
		<template #item.weightJewelry="{value}">
			<span class="text-indigo-darken-3">{{ value }}</span>
		</template>
		<template #item.status="{value}">
			<CastUtilStatus
				v-if="value"
				:value
			/>
		</template>
		<template #item.detail="{item}">
			<v-btn
				variant="tonal"
				rounded
				append-icon="mdi-playlist-star"
				:text="$t('detail')"
				@click="detail(item)"
			></v-btn>
			<v-sheet class="text-caption pt-1 d-flex flex-row align-center ga-1">
				<LogicProgressColor
					v-slot="{color}"
					:percent="getTotalProgress(item.totalCut, item.totalCount)"
				>
					<v-progress-linear
						rounded
						:color="color"
						:model-value="getTotalProgress(item.totalCut, item.totalCount)"
					></v-progress-linear>
				</LogicProgressColor>
				<div>({{ item.totalCut }}/{{ item.totalCount }})</div>
			</v-sheet>
		</template>
		<template #item.action="{item}">
			<UtilGroupAction
				:item="item"
				:lists="actions"
			/>
		</template>
	</v-data-table>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentType"
			v-bind="propAndEvent.prop"
			v-on="propAndEvent.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>