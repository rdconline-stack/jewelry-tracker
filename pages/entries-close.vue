<script
	setup
	lang="ts"
>
import type {GroupsAction} from "~/types/action";
import {EntryClearanceAskApproved, EntryClearanceAskDeleted, EntryClearanceDetail} from "#components";


const routesAdd = [
	{
		title: $t('byDay'),
		icon: 'mdi-calendar-badge',
		description: 'ប្រើប្រាស់ជាថ្ងៃជាគោល',
		path: '/statement_by_day',
		isDev: false
	},
	{
		title: $t('byCast'),
		icon: 'mdi-fire',
		description: 'តាមពុម្ភ',
		path: '/entry_by_cast',
		isDev: false
	},
	{
		title: $t('general'),
		icon: 'mdi-list-box-outline',
		description: '',
		path: '/entries-close-add',
		isDev: false
	}
]

const headers = ref<readonly any[]>([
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
		title: $t('via'),
		key: 'by',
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
		title: $t('weight') + $t('add') + '➕',
		key: 'weightAdded',
		align: 'end',
		sortable: false,
		value: (item: any) => '+ ' + formatNumber(item.weightAddedStone + item.weightAddedMaterial)
	},
	{
		title: $t('weightToCommit'),
		key: 'weightCommit',
		align: 'center',
		sortable: false,
		children: [
			{
				title: $t('jw') + $t('spare') + '🔑',
				key: 'weightSpare',
				align: 'end',
				sortable: false
			},
			{
				title: $t('mix') + $t('debris') + '♻',
				key: 'weightRemainingMaterialAudit',
				align: 'center',
				sortable: false,
			},
			{
				title: $t('weight') + $t('remain') + $t('jeweller') + '↙',
				key: 'weightRemaining',
				align: 'center',
				sortable: false,
				value: (item: any) => formatNumber(item.weightRemainingStone + item.weightRemainingMaterial)
			},
			{
				title: $t('total'),
				key: 'weightRemainingTotal',
				align: 'end',
				sortable: false,
				value: (item: any) => formatNumber(item.weightSpare + item.weightRemainingStone + item.weightRemainingMaterial)
			},
		]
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
		title: 'waitingToAccept',
		icon: 'mdi-clock',
		value: 'pending'
	},
	{
		title: 'accepted',
		icon: 'mdi-check-decagram',
		value: 'approved'
	},
	{
		title: 'deleted',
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
	endDate: null,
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
		class: 'bg-red-lighten-5',
	} : {
		class: ''
	}
}
const state = ref('created')
const switchDate = (status: string) => {
	let profile: string = '';
	let date: string = '';
	if (state.value != 'created') {
		profile = 'updated'
		switch (status) {
			case 'approved':
				date = 'approved';
				break;
			case 'deleted':
				date = 'deleted';
				break;
			default: {
				profile = 'created';
				date = 'created';
			}
		}
	} else {
		profile = 'created'
		date = 'created'
	}
	return {profile, date};
}

const type = (item: any): any => {
	if (!item.castId && !item.castDate) {
		return 'general'
	} else if (item.castId && !item.castDate) {
		return {
			title: 'cst',
			remark: item.castRemark,
			entryNumber: item.castEntryNumber,
		}
	} else if (!item.castId && item.castDate) {
		return {
			title: 'castDate',
			date: item.castDate
		}
	} else {
		return undefined
	}
}
onMounted(() => {
	useEntryCategory().list()
	refButton.value.click()
})

</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<span class="text-body-1 font-weight-bold pl-2">{{ $t('close') + $t('entry') + $t('jeweller') }}</span>
		</template>
		<template #append>
			<v-menu location="bottom">
				<template #activator="{props}">
					<v-btn
						v-bind="props"
						elevation="3"
						variant="elevated"
						color="primary"
						append-icon="mdi-archive-arrow-down-outline"
					>{{ $t('clearDebris') }}
					</v-btn>
				</template>
				<template #default>
					<v-list
						density="comfortable"
						class="ma-0 pa-0"
					>
						<template
							v-for="(route,index) in routesAdd"
						>
							<v-hover #="{props, isHovering}">
								<v-list-item
									v-bind="props"
									:append-icon="route.icon"
									:to="route.path"
									:disabled="route.isDev"
									:class="index < routesAdd.length ? 'border-b': ''"
								>
									<template #title>
										<span :class="isHovering ? 'font-weight-bold text-primary':''">{{ route.title
											}}</span>
									</template>
									<template #subtitle>
										<span class="text-caption">{{ route.description }}</span>
									</template>
									<template #append>
										<v-avatar
											variant="tonal"
											:icon="route.icon"
										></v-avatar>
									</template>
								</v-list-item>
							</v-hover>
						</template>
					</v-list>
				</template>
			</v-menu>
		</template>
	</v-toolbar>
	<UtilTableServer
		url="/api/entry/statement/list"
		:item-per-page="itemsPerPage"
		#default="{items, loading, onFilter, pagination, handlerPagination}"
	>
		<v-data-table-server
			fixed-header
			density="compact"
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
				<UtilLoading/>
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
								:text="$t(status.title)"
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
				<b> {{ $t('entryNumber') }}</b>
			</template>
			<template #header.by="{column}">
				<div class="d-flex flex-row align-center ga-1"><b class="text-accent"> {{ column.title }}</b>
					<v-icon
						size="small"
						icon="mdi-tune-vertical-variant"
					/>
				</div>
			</template>
			<template #item.statementNumber="{value, item}">
				<div class="d-flex flex-column align-start">
					<v-hover #default="{props, isHovering}">
						<strong
							v-bind="props"
							:class="{'text-decoration-underline font-weight-bold cursor-pointer': isHovering}"
						>{{ value }}</strong>
					</v-hover>
				</div>
			</template>
			<template #item.status="{value}">
				<v-sheet
					class="d-flex d-block"
					width="105"
				>
					<v-chip
						class="w-100 d-flex flex-row ga-2 justify-center "
						label
						v-if="value=='pending'"
						color="indigo"
					>
						<v-icon icon="mdi-clock"/>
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
						<span>{{ $t(value) }}</span>
					</v-chip>
					<v-chip
						class="w-100 d-flex flex-row justify-center"
						label
						v-else-if="value=='deleted'"
						color="error"
					>
						<v-icon icon="mdi-delete-variant"/>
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
			<template #item.by="{item}">
				<div
					class="d-flex flex-column align-start ga-1 py-1"
					v-if="type(item)"
				>
					<v-chip
						label
						size="small"
						v-if="type(item)?.title"
					>{{ $t(type(item)?.title) }}
					</v-chip>
					<div
						class="text-caption font-weight-bold"
						v-if="type(item)?.date"
					>{{ useDateFormat(type(item)?.date, 'DD/MM/YYYY') }}
					</div>
					<div
						class="text-caption"
						v-if="type(item)?.remark"
					>
						<v-sheet
							min-width="20"
							class="bg-primary pa-1 text-center rounded"
						>
							{{ type(item)?.remark }}
						</v-sheet>
						<span
							v-if="type(item)?.entryNumber"
							class="text-primary text-medium-emphasis"
						>{{ type(item)?.entryNumber }}</span>
					</div>
				</div>
			</template>
			<template #header.weightLoss="{column}">
				<span class="text-error">{{ column.title }}</span>
			</template>
			<template #header.weightCommit="{column}">
				<div class=" font-weight-bold text-indigo border-e fill-height d-flex flex-row align-center justify-center border-s">
					{{
						column.title
					}}
					<v-icon
						class="ml-2"
						icon="mdi-check-outline"
					/>
				</div>
			</template>
			<template #header.weightSpare="{column}">
				<div
					v-tooltip:bottom="'ទម្ងន់សល់កញ្ចប់ដែរមិនផ្តល់ឲ្យជាង'"
					class="fill-height border-s d-flex flex-row align-center justify-center pl-3"
				>{{
						column.title
					}}
				</div>
			</template>
			<template #item.weightSpare="{value}">
				<div class="border-s fill-height d-flex flex-row align-center justify-end">{{ formatNum(value) }}</div>
			</template>
			<template #header.weightRemainingMaterialAudit="{column}">
				<div
					class="fill-height d-flex flex-row align-center justify-end pl-3 text-purple"
				>{{
						column.title
					}}
				</div>
			</template>
			<template #item.weightRemainingMaterialAudit="{value}">
				<div class="fill-height d-flex flex-row align-center justify-end text-purple font-weight-bold">{{
						formatNum(value)
					}}
				</div>
			</template>
			<template #header.weightRemaining="{column}">
				<div
					class="fill-height d-flex flex-row align-center justify-end "
				>{{
						column.title
					}}
				</div>
			</template>
			<template #item.weightRemaining="{value}">
				<div class="fill-height d-flex flex-row align-center justify-end  ">{{
						value
					}}
				</div>
			</template>
			<template #header.weightRemainingTotal="{column}">
				<div
					class="fill-height d-flex flex-row align-center justify-end pr-3 border-e text-indigo"
				>{{
						column.title
					}}
				</div>
			</template>
			<template #item.weightRemainingTotal="{value}">
				<v-sheet
					width="50"
					class="fill-height bg-transparent d-flex border-e pr-3 flex-row align-center justify-end text-indigo font-weight-bold"
				>{{
						value
					}}
				</v-sheet>
			</template>


			<template #item.weightLoss="{value}">
				<span v-if="value < 0">{{ $t('over') }}</span>
				<span class="text-error font-weight-bold text-body-2">{{ formatNumber(Math.abs(value)) }}</span>
			</template>
			<template #header.createdByProfile>
				<v-sheet
					width="220"
					class="d-flex flex-row justify-center"
				>
					<UtilTableSwitchDateProfile
						:adds="[{
									title: $t('update'),
									key: 'updated',
									icon: 'mdi-history'
						}]"
						density="comfortable"
						v-model:value="state"
					/>
				</v-sheet>
			</template>
			<template #item.createdByProfile="{item}">
				<v-sheet
					width="220"
					class="d-flex flex-column align-center justify-center"
				>
					<UtilUserCreatedByProfile
						:width="220"
						v-if="item[switchDate(item.status).profile+ 'ByProfile']"
						:item="item[switchDate(item.status).profile + 'ByProfile']"
						:date="item[switchDate(item.status).date+'At']"
						:show-time-ago="true"
					/>
				</v-sheet>

			</template>
			<template #item.note="{value, item}">
				<div class="d-flex flex-row align-center ga-1">
					<UtilPhotos
						:width="90"
						:height="70"
						:src="item.photoUrls"
					/>
					<UtilNoteView
						:height="70"
						:width="120"
						:note="value || ''"
					/>
				</div>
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