<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import type {GroupsAction} from "~/types/action";
import {EntryClearanceAskApproved, EntryClearanceAskDeleted, EntryClearanceDetail} from "#components";

const emit = defineEmits<{
	(e: 'refresh'): void
}>()

const prop = defineProps<{
	item: any
}>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false,
	},
	{
		title: $t('entryNumber'),
		key: 'statementNumber',
		sortable: false,
	},
	
	{
		title: $t('quantity') + $t('entry'),
		key: 'entryCount',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('weight') + $t('change'),
		key: 'weight',
		sortable: false
	},
	{
		title: $t('weightSpare') + '🔑',
		key: 'weightSpare',
		align: 'center',
		sortable: false
	},
	{
		title: $t('weight') + $t('add') + '➕',
		key: 'weightAdded',
		align: 'center',
		sortable: false,
		value: (item: any) => formatNumber(item.weightAddedStone + item.weightAddedMaterial)
	},
	{
		title: $t('weight') + $t('remain') + $t('jeweller') + '↙',
		key: 'weightRemaining',
		align: 'center',
		sortable: false,
		value: (item: any) => formatNumber(item.weightRemainingStone + item.weightRemainingMaterial)
	},
	{
		title: $t('weight') + $t('debris') + '♻',
		key: 'weightRemainingMaterialAudit',
		align: 'center',
		sortable: false,
	},
	{
		title: $t('weightLoss') + '⚠',
		key: 'weightLoss',
		sortable: false,
		align: 'end',
	},
	{
		title: $t('createdBy'),
		key: 'createdByProfile',
		align: 'center',
		sortable: false,
		width: 120
	},
	{
		title: $t('note'),
		sortable: false,
		key: 'note',
		align: 'center'
	},
	{
		title: $t('photo'),
		key: 'photoUrls',
		sortable: false,
		align: 'center'
	},
	{
		title: '',
		key: 'action',
		sortable: false,
		align: 'end'
	}
]);
const {
	data,
	status,
	refresh
} = useLazyAsyncData(`statement_by_${prop.item.id}`, async () => await useEntry().listStatement({
	limit: 100,
	page: 1,
	castId: prop.item.id
}));
const dialog = ref(false)
const dynamicComponent = shallowRef();
const dynamicEventAndProp = shallowRef({
	event: {},
	prop: {}
})
const refreshData = defineModel<boolean>('refreshData', {
	default: null
})
const closeDialog = (event: any) => {
	if (event) {
		refresh();
		emit('refresh');
		refreshData.value = event;
	}
	dialog.value = false;
}
const actions = ref<GroupsAction<any>[]>([
	{
		title: $t('detail'),
		color: 'indigo',
		icon: 'mdi-certificate',
		disable: (item: any) => false,
		show: (item: any) => true,
		onClick: (item: any) => {
			dynamicComponent.value = EntryClearanceDetail;
			dynamicEventAndProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					id: item.id
				}
			}
			dialog.value = true
		},
	},
	{
		title: $t('approved'),
		color: 'success',
		icon: 'mdi-check-decagram-outline',
		disable: (item: any) => item.status == 'deleted',
		show: (item: any) => item.status != 'approved' && useMenu().checkKey('entry:confirm_statement'),
		onClick: (item: any) => {
			dynamicComponent.value = EntryClearanceAskApproved;
			dynamicEventAndProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					item: item
				}
			}
			dialog.value = true
		},
	},
	{
		title: $t('delete'),
		color: 'error',
		icon: 'mdi-trash-can',
		disable: (item: any) => item.status == 'approved',
		show: (item: any) => item.status != 'deleted',
		onClick: (item: any) => {
			dynamicComponent.value = EntryClearanceAskDeleted;
			dynamicEventAndProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					item: item
				}
			}
			dialog.value = true
		},
	}
]);
</script>

<template>
	<v-data-table-virtual
		fixed-header
		density="compact"
		:headers
		:height="$vuetify.display.height - 200"
		:items="data?.records"
		:loading="status == 'pending'"
		hover
	>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #item.statementNumber="{value, item}">
			<v-hover #default="{props, isHovering}">
				<span
					v-bind="props"
					:class="{'text-decoration-underline font-weight-bold cursor-pointer': isHovering}"
				>{{ value }}</span>
			</v-hover>
			<v-chip
				class="w-100 d-flex flex-row justify-center"
				size="small"
				label
				v-if="item.status=='pending'"
				color="indigo"
			>
				<v-icon icon="mdi-clock"/>
				<v-sheet width="5"></v-sheet>
				<span>{{ $t(item.status) }}</span>
			</v-chip>
			<v-chip
				size="small"
				class="w-100 d-flex flex-row justify-center"
				label
				v-else-if="item.status=='approved'"
				color="success"
				variant="flat"
			>
				<v-icon icon="mdi-check-decagram"/>
				<v-sheet width="5"></v-sheet>
				<span>{{ $t(item.status) }}</span>
			</v-chip>
			<v-chip
				class="w-100 d-flex flex-row justify-center"
				label
				size="small"
				v-else-if="item.status=='deleted'"
				color="error"
			>
				<v-icon icon="mdi-delete-variant"/>
				<v-sheet width="5"></v-sheet>
				<span>{{ $t(item.status) }}</span>
			</v-chip>
		</template>
		<template #item.weight="{item}">
			<div class="d-flex flex-column">
				<div class="d-flex flex-row align-center ga-2">
					<v-icon
						color="warning"
						size="small"
						icon="mdi-arrow-top-right-thin-circle-outline"
					/>
					:
					<pre> {{ formatNumber(item.weightInit) }}</pre>
				</div>
				<div class="d-flex flex-row align-center ga-2">
					<v-icon
						color="success"
						size="small"
						icon="mdi-arrow-bottom-left-thin-circle-outline"
					/>
					:
					<pre class="font-weight-bold"> {{ formatNumber(item.weightUpdate) }}</pre>
				</div>
			</div>
		</template>
		<template #header.weightLoss="{column}">
			<span class="text-error">{{ column.title }}</span>
		</template>
		
		<template #item.weightLoss="{value}">
			<span v-if="value < 0">{{ $t('over') }}</span>
			<span class="text-error">{{ formatNumber(Math.abs(value)) }}</span>
		</template>
		<template #item.createdByProfile="{value,item}">
			<div class="d-flex flex-row justify-center">
				<UtilUserCreatedByProfile
					v-if="value"
					:date="item.createdAt"
					:item="value"
					:show-time-ago="true"
				/>
			</div>
		</template>
		<template #item.createdAt="{value}">
			<div class="d-flex flex-row justify-center">
				<UtilDateView
					:date="value"
					format="DD/MM/YYYY hh:mm A"
				/>
			</div>
		</template>
		<template #item.note="{value}">
			<UtilNoteView
				:width="100"
				:height="70"
				:note="value || ''"
			/>
		</template>
		<template #item.photoUrls="{value}">
			<UtilPhotos
				:width="75"
				:src="value"
			/>
		</template>
		<template #item.action="{item}">
			<UtilActionMenu
				:actions
				:item
				icon="mdi-dots-vertical-circle-outline"
			/>
		</template>
	
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<component
			:is="dynamicComponent"
			v-bind="dynamicEventAndProp.prop"
			v-on="dynamicEventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>