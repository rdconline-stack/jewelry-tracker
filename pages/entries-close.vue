<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import type {GroupsAction} from "~/types/action";
import {EntryClearanceAskApproved, EntryClearanceAskDeleted, EntryClearanceDetail} from "#components";

const routeToAdd = () => {
	navigateTo({
		name: 'entries-close-add'
	})
};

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
		title: $t('status'),
		key: 'status',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('quantity') + $t('entry'),
		key: 'entryCount',
		sortable: false,
		align: 'center',
		width: 100,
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
		title: $t('createdBy'),
		key: 'createdByProfile',
		align: 'start',
	},
	{
		title: '',
		key: 'action',
		sortable: false,
		align: 'end'
	},
]);

const statues = ref([
	{
		icon: 'mdi-clock',
		value: 'pending'
	},
	{
		icon: 'mdi-check-decagram',
		value: 'approved'
	},
	{
		icon: 'mdi-delete-variant',
		value: 'deleted'
	}
])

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
const filter = ref({
	status: null,
	search: null,
	startDate: null,
	endDate: null
})

const refButton = ref()

const dialog = ref(false)
const dynamicComponent = shallowRef();
const dynamicEventAndProp = shallowRef({
	event: {},
	prop: {}
})

const itemsPerPage = ref(10);
const closeDialog = (event: any) => {
	if (event) {
		refButton.value.click();
	}
	dialog.value = false
	
};
const cellRows = (cell: any) => {
	return cell.item.status == 'deleted' ? {
		class: 'bg-orange-lighten-5',
	} : {
		class: ''
	}
}
const state = ref('created')
onMounted(() => {
	useEntryCategory().list()
	refButton.value.click()
})

</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<span class="text-body-1 font-weight-bold">{{ $t('close') + $t('entry') + $t('jeweller') }}</span>
		</template>
		<template #append>
			<v-btn
				variant="flat"
				color="indigo"
				append-icon="mdi-plus"
				@click="routeToAdd"
			>{{ $t('create') + $t('close') + $t('entry') }}
			</v-btn>
		</template>
	</v-toolbar>
	<UtilTableServer
		url="/api/entry/statement/list"
		:item-per-page="itemsPerPage"
		#default="{items, loading, onFilter, pagination, handlerPagination}"
	>
		<v-data-table-server
			fixed-header
			:headers
			:height="$vuetify.display.height - 225"
			:items
			:items-length="pagination?.totalRecord || 0"
			:items-per-page-text="$t('itemsPerPageText')"
			@update:page="(page: any) => {
				handlerPagination({page: page})
			}"
			v-model:items-per-page="itemsPerPage"
			:loading
			hover
			:cell-props="cellRows"
		>
			<template #no-data>
				<UtilEmpty/>
			</template>
			<template #loading>
				<v-skeleton-loader type="table-row@3"/>
			</template>
			<template #top>
				<div class="d-flex flex-row ga-2 align-center pb-2">
					<div class="pt-2 pl-2">
						<v-btn-toggle
							border
							divided
							v-model="filter.status"
							@update:model-value="onFilter(filter)"
						>
							<v-btn
								v-for="status in statues"
								:text="$t(status.value)"
								:append-icon="status.icon"
								:value="status.value"
							>
							
							</v-btn>
						</v-btn-toggle>
					</div>
					<v-responsive
						max-width="220"
						class="pt-2 pl-2"
					>
						<v-text-field
							hide-details
							:label="$t('search')"
							v-model="filter.search"
							@keydown.enter="onFilter(filter)"
						/>
					</v-responsive>
					<div class="pt-2">
						<v-btn
							:loading
							:disabled="loading"
							@click="onFilter(filter)"
							icon="$search"
						/>
					</div>
				</div>
				<v-divider/>
			</template>
			<template #header.statementNumber>
				{{ $t('entryNumber') + $t('debris') }} / <b>{{ $t('castNumber') }}</b>
			</template>
			<template #item.statementNumber="{value, item}">
				<div class="d-flex flex-column align-start">
					<v-hover #default="{props, isHovering}">
						<strong
							v-bind="props"
							:class="{'text-decoration-underline font-weight-bold cursor-pointer': isHovering}"
						>{{ value }}</strong>
					</v-hover>
					<template
						v-if="item.castId"
					>
						<v-chip
							color="indigo"
							size="small"
							variant="elevated"
							elevation="5"
						>{{ item.castRemark }}
						</v-chip>
						<div>{{ item.castEntryNumber }}</div>
					</template>
				</div>
			</template>
			<template #item.status="{value}">
				<v-sheet
					class="d-flex d-block"
					width="140"
				>
					<v-chip
						class="w-100 d-flex flex-row justify-center "
						label
						v-if="value=='pending'"
						color="indigo"
					>
						<v-icon icon="mdi-clock"/>
						<v-sheet width="5"></v-sheet>
						<span>{{ $t(value) }}</span>
					</v-chip>
					<v-chip
						class="w-100 d-flex flex-row justify-center"
						label
						v-else-if="value=='approved'"
						color="success"
						variant="flat"
					>
						<v-icon icon="mdi-check-decagram"/>
						<v-sheet width="5"></v-sheet>
						<span>{{ $t(value) }}</span>
					</v-chip>
					<v-chip
						class="w-100 d-flex flex-row justify-center"
						label
						v-else-if="value=='deleted'"
						color="error"
					>
						<v-icon icon="mdi-delete-variant"/>
						<v-sheet width="5"></v-sheet>
						<span>{{ $t(value) }}</span>
					</v-chip>
				</v-sheet>
			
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
			<template #header.createdByProfile>
				<v-sheet
					width="180"
					class="d-flex flex-row justify-center"
				>
					<UtilTableSwitchDateProfile
						:adds="[{title: $t('accept'), key: 'approved', icon: 'mdi-check-decagram-outline'}]"
						density="comfortable"
						v-model:value="state"
					/>
				</v-sheet>
			</template>
			<template #item.createdByProfile="{item}">
				<v-sheet
					width="180"
					class="d-flex flex-row align-center justify-center"
				>
					<UtilUserCreatedByProfile
						v-if="item[state+ 'ByProfile']"
						:item="item[state + 'ByProfile']"
						:date="item[state+'At']"
						:show-time-ago="true"
					/>
				</v-sheet>
			</template>
			<template #item.note="{value}">
				<UtilNoteView
					:width="150"
					:note="value || ''"
				/>
			</template>
			<template #item.photoUrls="{value}">
				<UtilPhotos
					:width="90"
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
			<template #footer.prepend>
				<button
					ref="refButton"
					@click="onFilter(filter)"
				></button>
			</template>
		</v-data-table-server>
	</UtilTableServer>
	<v-dialog
		v-model="dialog"
		persistent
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