<script
	setup
	lang="ts"
>
import {UseClipboard} from "@vueuse/components";
import type {ActionEntry} from "~/types/action";
import {reasons} from "~/types/reason";
import {EntryNote, EntryReturn, JewelryProgressAssembly, UtilAskToDelete, UtilFreezeItem} from "#components";

const {replace} = useRouter()

const emit = defineEmits<{
	(e: 'switch', filter: any): void
}>()

const categoryId = inject<any>('entry-category-id')

const itemsPerPage = ref(15);
const currentPage = ref(1)
const filter = defineModel<any>('filter', {
	default: {
		status: null,
		onlyMe: false,
		isClosed: false,
		jewellerIds: null,
		materialCode: null,
		netLevel: null,
		weight: null,
		dateFilter: null,
		startDate: null,
		endDate: null,
		search: null,
		orderNumber: null
	}
});


const serverPagination = ref<any>({});
const serverItems = ref<any[]>([]);
const serverSummary = ref<any>({});
const loading = ref(false);
const loadingFrozen = ref(false);

const selectedItem = ref<any>();
const frozenState = ref<boolean>()
const freezeReason = reasons;
const otherReasonValue = ref(null);

const dialog = ref(false);
const dialogComponent = shallowRef();
const componentProps = ref();
const componentEvents = ref();

const statusMap = useState<any>('detailStatusMap');


const dateValue = ref<'created' | 'updated'>('updated');

const headers: readonly any[] = [
	{
		title: $t('index'),
		align: 'start',
		sortable: false,
		key: 'index',
		width: 20
	},
	{
		title: $t('status'),
		align: 'start',
		key: 'status',
		sortable: false,
		width: 70
	},
	{
		title: $t('createdAt'),
		align: 'start',
		key: 'createdAt',
		sortable: false,
	},
	{
		title: $t('jeweller'),
		align: 'center',
		key: 'jewellerIds',
		sortable: false,
		width: 100
	},
	{
		title: $t('photo'),
		align: 'center',
		key: 'photo',
		value: 'avatarUrl',
		sortable: false,
		width: 120,
	},
	{
		title: $t('entryInformation'),
		align: 'start',
		key: 'entryInfo',
		sortable: false,
	},
	{
		title: $t('remark'),
		align: 'center',
		key: 'remark',
		sortable: false,
	},
	{
		title: $t('jewelryInfo'),
		align: 'start',
		key: 'jewelryInfo',
		sortable: false,
	},
	{
		title: $t('weightInit'),
		align: 'center',
		key: 'weightInit',
		sortable: false,
		minWidth: '150',
	},
	{
		title: $t('weightUpdate'),
		align: 'end',
		key: 'weightUpdate',
		sortable: false,
		minWidth: '200'
	},
	{
		title: '...',
		align: 'end',
		key: 'action',
		sortable: false,
		width: 20
	},
]

const actions: ActionEntry<any>[] = [
	{
		title: $t('entryDetailNotes'),
		icon: 'mdi-note-search-outline',
		enable: () => false,
		disable(): boolean {
			return false
		},
		
		onChange(item: any) {
			componentProps.value = {
				title: $t('entryDetailNotes'),
				item: item
			}
			componentEvents.value = {
				close: onClose
			}
			dialogComponent.value = EntryNote;
			dialog.value = true;
		}
	},
	{
		title: $t('record') + $t('jw'),
		icon: 'mdi-record-circle-outline',
		enable: (item?: any) => item.isFinished,
		disable(): boolean {
			return false
		},
		
		onChange(item: any) {
			componentProps.value = {
				item: item,
				keyId: 'jewelryId'
			}
			componentEvents.value = {
				close: onClose
			}
			dialogComponent.value = JewelryProgressAssembly;
			dialog.value = true;
		}
	},
	{
		title: $t('returnJewelryFromJeweller'),
		icon: 'mdi-arrow-down-box',
		color: 'primary',
		enable(item?: any): boolean {
			return !item.isFinished
		},
		disable(item?: any): boolean {
			return item.isFrozen
		},
		onChange(item: any) {
			componentProps.value = {
				item: item
			}
			componentEvents.value = {
				close: onClose
			}
			dialogComponent.value = EntryReturn;
			dialog.value = true;
		}
	},
	{
		title: $t('cancelReturnFromJeweller'),
		icon: 'mdi-undo',
		color: 'error',
		enable(item?: any): boolean {
			return item.isFinished
		},
		disable(): boolean {
			return false
		},
		
		onChange(item: any) {
			selectedItem.value = item;
			componentProps.value = {
				text: `លុបទទួលគ្រឿងទម្ងន់ទទួល ០! (${item.jewelryCode})`,
				type: 'warning',
				icon: 'mdi-undo',
			}
			componentEvents.value = {
				confirm: onCancelReturn,
				disprove: onClose
			}
			dialogComponent.value = UtilAskToDelete;
			dialog.value = true;
		}
	},
	{
		title: $t('freeze'),
		icon: 'mdi-snowflake',
		enable(item?: any): boolean {
			return !item.isFrozen
		},
		disable(item?: any): boolean {
			return item.isFinished
		},
		onChange(item: any) {
			frozenState.value = true
			selectedItem.value = item
			componentProps.value = {
				title: ($t('freezeJewelryCode') + item.jewelryCode + ' ?'),
				loading: loadingFrozen.value
			}
			componentEvents.value = {
				confirm: toggleFrozen,
				disprove: onClose
			}
			dialogComponent.value = UtilFreezeItem;
			dialog.value = true;
		}
	},
	{
		title: $t('unFreeze'),
		icon: 'mdi-snowflake-off',
		enable(item?: any): boolean {
			return item.isFrozen
		},
		disable(item?: any): boolean {
			return item.isFinished
		},
		onChange(item: any) {
			selectedItem.value = item;
			frozenState.value = false
			componentProps.value = {
				text: `${$t('unFreezeJewelryCode')} ${item.jewelryCode} ?`,
				'text-color': "indigo",
				'icon': "mdi-snowflake-off"
			};
			componentEvents.value = {
				confirm: toggleFrozen,
				disprove: onClose
			}
			dialogComponent.value = UtilAskToDelete;
			dialog.value = true;
		}
	}
];
const reset = (): void => {
	const defaultFilter = {
		status: null,
		onlyMe: false,
		isClosed: false,
		jewellerIds: null,
		materialCode: null,
		netLevel: null,
		weight: null,
		dateFilter: null,
		startDate: null,
		endDate: null,
		search: null,
		orderNumber: null
	}
	Object.keys(defaultFilter).forEach((key: string): void => {
		filter.value[key] = defaultFilter[key]
	})
	setTimeout(() => {
		updateFilter()
	}, 300)
}

const fetchServerItems = async () => {
	loading.value = true;
	try {
		const {records, pagination, summary} = await useEntry().detailList({
			limit: itemsPerPage.value,
			page: currentPage.value,
			categoryId: categoryId.value,
			...filter.value
		});
		if (records) serverItems.value = records;
		if (pagination) serverPagination.value = pagination;
		if (summary) serverSummary.value = summary;
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false
	}
}
const updateFilter = () => {
	currentPage.value = 1
	if (!loading.value) fetchServerItems();
}

const onCancelReturn = async () => {
	const submit = {
		entryId: selectedItem.value.entryId,
		jewelryId: selectedItem.value.jewelryId,
		isFinished: false,
	}
	const res = await useEntry().toggleFinishDetail(submit);
	if (res) {
		dialog.value = false;
		await fetchServerItems();
	}
}


const toggleFrozen = async () => {
	const submit: any = {
		id: selectedItem.value.id,
		entryId: selectedItem.value.entryId,
		jewelryId: selectedItem.value.jewelryId,
		isFrozen: frozenState.value,
		photoUrls: frozenState.value ? null : '',
		note: otherReasonValue.value,
	}
	loadingFrozen.value = true;
	try {
		await useEntry().toggleFreezeDetail(submit);
	} catch (e) {
		console.error(e)
	} finally {
		loadingFrozen.value = false;
		dialog.value = false;
		await fetchServerItems();
	}
};
const onClose = (event: any) => {
	if (event) fetchServerItems()
	dialog.value = false;
}

const cellClass = (cell: any) => {
	return cell.column.key === 'status' ? {
		class: `bg-${statusMap.value[cell.item.status].color}-darken-3`
	} : ''
}

const rowClass = (row: any) => {
	return row.item.status === 'deleted' ? {
		class: 'bg-red-lighten-5'
	} : ''
}


const routeToEntry = (number: string) => {
	emit('switch', number);
}

const returnJWFromJeweller = (item: any) => {
	componentProps.value = {
		item: item
	}
	componentEvents.value = {
		close: onClose
	}
	dialogComponent.value = EntryReturn;
	dialog.value = true;
}
watch(() => categoryId.value, () => {
	updateFilter()
})
onMounted(() => {
	fetchServerItems()
})
</script>

<template>
	<v-data-table-virtual
		fixed-header
		hover
		:height="$vuetify.display.height - 250"
		:headers
		:items="serverItems"
		:loading
		:items-per-page-text="$t('itemsPerPageText')"
		:cell-props="cellClass"
		:row-props="rowClass"
	>
		<template #top>
			<slot
				name="filter"
				:refresh="updateFilter"
				:resetFilter="reset"
			/>
			<v-divider/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #no-data>
			<UtilEmpty :text="$t('notFound')"/>
		</template>
		
		<template #item.index="{value}">
			{{ value }}.
		</template>
		<template #item.status="{value}">
			<EntryUtilDetailStatusView :status="value"/>
		
		</template>
		<template #header.createdAt>
			<div class="d-flex flex-row justify-center align-center ">
				<v-btn-toggle
					border
					mandatory
					divided
					density="comfortable"
					v-model="dateValue"
				>
					<v-btn
						size="small"
						value="created"
						:text="$t('create')"
					/>
					<v-btn
						size="small"
						value="updated"
						:text="$t('edit')"
					/>
				</v-btn-toggle>
			</div>
		</template>
		<template #item.createdAt="{value, item}">
			<UtilUserCreatedByProfile
				:item="item[dateValue+'ByProfile']"
				:date="item[dateValue+'At']"
				:show-time-ago="true"
			/>
		</template>
		<template #item.complements="{value}">
		
		</template>
		<template #item.jewellerIds={value,item}>
			<v-card
				elevation="0"
				:disabled="item.status === 'deleted'"
				variant="text"
			>
				<EntryJewellerUpdate
					:width="160"
					:entry-detail="item"
				>
					<div
						class="d-flex flex-row align-center"
						v-if="value?.length > 0"
					>
						<template
							v-for="jewelerId in value"
							:key="jewelerId"
						>
							<LogicStaff
								v-if="value.length > 0"
								:id="jewelerId"
								#default="{avatarUrl, fullName}"
							>
								<v-avatar
									v-tooltip="fullName"
									style="margin-right: -10px"
									:image="avatarUrl"
								>
									<UtilImage
										v-if="avatarUrl"
										:src="avatarUrl"
									/>
									<v-icon
										icon="mdi-account"
										v-if="!avatarUrl"
									/>
								</v-avatar>
							</LogicStaff>
						</template>
					</div>
					<div
						v-else
						class="py-2 text-start text-error"
					>
						{{ $t('notSetYet') + $t('jeweler') }}
					</div>
				</EntryJewellerUpdate>
			</v-card>
		</template>
		<template #item.photo="{value, item}">
			<UtilImage
				:width="120"
				:height="80"
				:src="value"
				:cover="true"
				:dialog="true"
				v-if="!item.photoUrls"
			/>
			<UtilPhotos
				v-else
				:src="item.photoUrls"
				:width="120"
				:is-up-to-date="true"
			/>
		</template>
		<template #item.entryInfo="{item}">
			<div class="d-flex flex-column ga-1 py-1 justify-start">
				<div v-if="item.complements.length > 0">
					<v-menu>
						<template #activator="{props}">
							<v-badge
								color="error"
								floating
								inline
								:model-value="item.complements.length > 0"
								:content="`x${item.complements.length}`"
							>
								<v-btn
									variant="flat"
									size="small"
									v-if="item.complements.length > 0"
									v-bind="props"
									append-icon="mdi-key-star"
									:text="$t('complement')"
								/>
							</v-badge>
						</template>
						<v-sheet class="bg-white d-flex flex-column ga-1 pa-2">
							<template v-for="complement in item.complements">
								<UseClipboard
									v-slot="{copy, copied}"
									:source="complement"
								>
									<div
										class="font-weight-bold text-body-2 d-flex flex-row align-center ga-2 cursor-pointer"
										:class="{'text-primary': copied}"
									>
										{{ complement }}
										<v-btn
											variant="tonal"
											size="small"
											@click="copy()"
											:icon="copied ? '$copied' : '$copy'"
										/>
									</div>
								</UseClipboard>
							</template>
						</v-sheet>
					</v-menu>
				</div>
				<div class="d-flex flex-row ga-1 pl-1">
					<pre class="text-caption">{{ $t('entryNumber') }}៖</pre>
					<v-hover #="{props, isHovering}">
						<div
							v-bind="props"
							:class="{'text-decoration-underline text-indigo cursor-pointer': isHovering}"
							@click="routeToEntry(item.entryNumber)"
							class="font-weight-bold"
						>{{ item.entryNumber }}
						</div>
					</v-hover>
				</div>
				<div class="d-flex flex-row align-center">
					<!--					<pre class="text-caption">{{ $t('type') }}៖</pre>-->
					<LogicEntryCategory
						:id="item.entryCategoryId"
						v-slot="{icon, title, color}"
					>
						<v-chip
							size="small"
							:prepend-icon="icon"
							:text="title"
							:color="color"
						></v-chip>
					</LogicEntryCategory>
				</div>
			</div>
		</template>
		<template #item.remark="{value}">
			<div class="d-flex justify-center">
				<UtilNoteView
					:note="value || ''"
					:width="120"
					:height="80"
				/>
			</div>
		</template>
		<template #item.jewelryInfo="{item}">
			<div class="d-flex flex-column">
				<LogicJewelryCategory
					:id="item.jewelryCategoryId"
					#="{description}"
				>
					<div class="text-caption font-weight-bold">{{ description }}</div>
				</LogicJewelryCategory>
				<v-badge
					icon="mdi-lock"
					color="error"
					inline
					v-model="item.isFrozen"
				>
					<UseClipboard
						v-slot="{copy, copied}"
						:source="item.jewelryCode"
					>
						<div class="font-weight-bold text-indigo text-body-2 d-flex flex-row align-center ga-2">
							{{ item.jewelryCode }}
							<v-btn
								variant="text"
								:icon="copied ? 'mdi-clipboard-check':'mdi-clipboard-outline'"
								@click="copy()"
								size="small"
								density="compact"
							/>
						</div>
					</UseClipboard>
				</v-badge>
				<div class="d-flex flex-row">
					<div
						v-tooltip="'លេខបញ្ជីកម្ម៉ង់'"
						class=" font-weight-bold text-body-2"
						v-if="item.orderNumber"
					>
						<v-icon icon="mdi-clipboard-list-outline"/>
						:
						{{ item.orderNumber || '' }}
					</div>
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</div>
			</div>
		</template>
		
		<template #header.weightInit>
			<div class="d-flex flex-row ga-1 align-center text-warning justify-center font-weight-bold">
				<v-icon icon="mdi-arrow-up"></v-icon>
				<div>{{ $t('weightInit') }}</div>
			</div>
		</template>
		<template #item.weightInit="{item}">
			<EntryUtilWeightInit :item/>
		</template>
		
		<template #header.weightUpdate>
			<div class="d-flex flex-row ga-1 align-center text-indigo justify-center font-weight-bold">
				<v-icon icon="mdi-arrow-down"></v-icon>
				<div>{{ $t('weightUpdate') }}</div>
			</div>
		</template>
		
		<template #item.weightUpdate="{item}">
			<EntryUtilWeightDetail
				v-if="item.status !== 'deleted'"
				:item
				@update="returnJWFromJeweller(item)"
				@record="actions[1].onChange(item)"
			/>
		</template>
		
		<template #item.photoFinished="{value}">
			<div
				v-if="value"
				class="d-flex align-center"
			>
				<UtilImage
					:width="120"
					:height="80"
					:src="value"
					:cover="true"
					:dialog="true"
				/>
			</div>
		</template>
		<template #item.action="{item}">
			<EntryTableAction
				v-if="item.status !== 'deleted'"
				:actions
				:item
			/>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="d-flex flex-row align-center pa-2">
				<dev-only>
					<div>
						{{ serverSummary }}
					</div>
				</dev-only>
				<v-spacer/>
				<UtilTablePagination
					deep
					v-model:items-per-page="itemsPerPage"
					v-model:current-page="currentPage"
					:pagination="serverPagination"
					@updated="fetchServerItems"
				/>
			</div>
		
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="dialogComponent"
			v-bind="componentProps"
			v-on="componentEvents"
		>
			<template
				#body
				v-if="dialogComponent === UtilFreezeItem"
			>
				<v-list
					class="ma-0 pa-0"
				>
					<template v-for="(reason, i) in freezeReason">
						<v-list-item
							:value="i"
							@click="otherReasonValue = reason.value"
						>
							<template v-slot:prepend="{ isActive }">
								<v-list-item-action start>
									<v-checkbox-btn :model-value="isActive"></v-checkbox-btn>
								</v-list-item-action>
								<v-list-item-action end>
									{{ reason.title }}
								</v-list-item-action>
							</template>
						</v-list-item>
						<v-divider></v-divider>
					</template>
					<v-list-item class="pa-2">
						<v-textarea
							rows="3"
							hide-details
							v-model="otherReasonValue"
							placeholder="ផ្សេងៗ"
						></v-textarea>
					</v-list-item>
				</v-list>
			</template>
		</component>
	</v-dialog>
</template>

<style scoped>

</style>