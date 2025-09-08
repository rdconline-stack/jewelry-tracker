<script
	setup
	lang="ts"
>
import type {GroupsAction} from "~/types/action";
import {
	JewelryFormAdd,
	JewelryFormDelete,
	JewelryFormFinish,
	JewelryFormSeparateToComplement,
	JewelryFormUpdateInformation,
	JewelryProgressAssembly,
	JewelryRecordDialog,
	PrintJeweryLabel
} from "#components";


const dialog = ref(false);

const selectedItem = ref();

const viewState = ref<'Grid' | 'Table'>('Table');


const filter = ref<any>({
	onlyMe: false,
	status_stock: null,
	isManufacturing: true,
	materialCode: null,
	netLevel: null,
	orderNumber: null,
	search: null,
	customerGroup: null,
	customerId: null,
	categoryId: null,
	orderBy: 'updated_at',
	orderDir: 'desc',
})


const loading = ref<boolean>(false);

const itemsPerPage = ref<number>(15);
const currentPage = ref<number>(1);

const recordsServer = ref<any[]>([]);
const paginationServer = ref<any>();
const summaryServer = ref<any>();


const actionComponent = shallowRef();
const actionComponentEventProp = shallowRef({
	event: {},
	prop: {}
});

const closeDialog = (event: any) => {
	if (event) {
		filter.value.search = event.code
		onFilter()
	}
	selectedItem.value = null;
	dialog.value = false
	
};


const addJewelry = () => {
	actionComponent.value = JewelryFormAdd;
	dialog.value = true
	actionComponentEventProp.value = {
		event: {
			close: closeDialog
		},
		prop: {}
	}
}


const detailJewelry = (event: any) => {
	actionComponent.value = JewelryProgressAssembly;
	actionComponentEventProp.value = {
		prop: {
			item: event
		},
		event: {
			close: closeDialog
		}
	}
	dialog.value = true
}

const fetchData = async () => {
	loading.value = true;
	const {records, pagination, summary} = await useJewelry().list({
		...filter.value,
		limit: itemsPerPage.value,
		page: currentPage.value
	});
	if (records) {
		recordsServer.value = records;
	}
	if (pagination) {
		paginationServer.value = pagination;
	}
	if (summary) {
		summaryServer.value = summary;
	}
	loading.value = false;
}

const onFilter = () => {
	currentPage.value = 1;
	fetchData();
}
const actions = ref<GroupsAction<any>[]>([
	{
		title: 'PRINT LABEL!',
		icon: 'mdi-tag',
		color: 'indigo',
		
		show: (item: any) => item.productionStep == 'FINISHED',
		disable: () => false,
		onClick: (item: any) => {
			actionComponent.value = PrintJeweryLabel;
			actionComponentEventProp.value = {
				prop: {
					item: item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('entryProgress'),
		icon: 'mdi-progress-star-four-points',
		color: 'indigo',
		
		show: () => true,
		disable: () => false,
		onClick: (item: any) => {
			actionComponent.value = JewelryRecordDialog;
			actionComponentEventProp.value = {
				prop: {
					item: item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
	// {
	// 	title: $t('edit'),
	// 	icon: 'mdi-pencil-circle',
	// 	color: '',
	// 	show: (item: any) => !item.isManufacturing,
	// 	disable: (item: any) => item.isLocked,
	// 	onClick: (item: any) => {
	// 		actionComponent.value = JewelryFormAdd;
	// 		actionComponentEventProp.value = {
	// 			event: {
	// 				close: closeDialog
	// 			},
	// 			prop: {
	// 				edit: item
	// 			}
	// 		}
	// 		dialog.value = true
	// 	}
	// },
	{
		title: $t('updateInformationJewelry'),
		icon: 'mdi-pencil-circle',
		color: '',
		show: (item: any) => item.productionStep != 'FINISHED',
		disable: () => false,
		onClick: (item: any) => {
			actionComponent.value = JewelryFormUpdateInformation;
			actionComponentEventProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					item
				}
			}
			dialog.value = true
		}
	},
	{
		title: 'បង្កើតជាគ្រឿងជួសជុល',
		icon: 'mdi-copyright',
		color: 'accent',
		show: () => true,
		disable: (item: any) => !item.isManufacturing,
		onClick: (item: any) => {
			actionComponent.value = JewelryFormAdd;
			actionComponentEventProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					item: item,
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('separateToComplement'),
		color: 'orange',
		icon: 'mdi-gesture-spread',
		show: (item: any) => {
			return item.productionStep != 'FINISHED'
				&& useMenu().checkKey('jewelry:can-create-separate')
				&& item.isManufacturing
			
		},
		disable: () => false,
		onClick: (item: any) => {
			actionComponent.value = JewelryFormSeparateToComplement;
			actionComponentEventProp.value = {
				prop: {
					item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('finish') + $t('jw'),
		color: 'success',
		icon: 'mdi-tag-check-outline',
		show: (item: any) => {
			return item.productionStep != 'FINISHED' && item.initWeight
		},
		disable: (item: any) => {
			return item.isLocked || item.updatedWeight == 0 || item.isBroken
		},
		onClick: (item: any) => {
			actionComponent.value = JewelryFormFinish;
			actionComponentEventProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					isFinished: true,
					item: item
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('return'),
		color: 'orange',
		icon: 'mdi-tag-check-outline',
		show: (item: any) => {
			return item.productionStep == 'FINISHED' && useMenu().checkKey('jewelry:return')
		},
		disable: (item: any) => {
			return item.stockStatus == 'SOLD'
		},
		onClick: (item: any) => {
			actionComponent.value = JewelryFormFinish;
			actionComponentEventProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					isFinished: false,
					item: item
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('delete'),
		color: 'red',
		icon: 'mdi-delete-variant',
		show: (item: any) => {
			return item.productionStep != 'FINISHED' && useMenu().checkKey('jewelry:can-cancel')
		},
		disable: () => false,
		onClick: (item: any) => {
			actionComponent.value = JewelryFormDelete;
			actionComponentEventProp.value = {
				prop: {
					item
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	},
])

onMounted(() => {
	fetchData();
	useJewelry().listGrade(true)
	useCustomer().groupList(true)
})
</script>

<template>
	<div class="d-flex flex-row justify-space-between align-center ga-2 px-2 border-b">
		<v-btn-toggle
			mandatory
			divided
			border
			v-model="viewState"
		>
			<v-btn
				icon="mdi-format-list-numbered"
				value="Table"
			/>
			<v-btn
				icon="mdi-grid-large"
				value="Grid"
			/>
		</v-btn-toggle>
		<JewelryFilterFixType
			v-model:filter="filter"
			v-model:loading="loading"
			@filter="onFilter"
		/>
		<div class="flex-fill text-right">
			<v-btn-group>
				<v-btn
					variant="elevated"
					elevation="5"
					color="success"
					:text="$t('add')+ $t('jw') + $t('fix')"
					@click="addJewelry"
				/>
				<v-btn
					v-if="useMenu().checkKey('jewelry:deleted_table')"
					color="red"
					append-icon="mdi-delete-variant"
					to="/jewelry/cancel"
				>តារាងគ្រឿងលុប
				</v-btn>
			</v-btn-group>
		</div>
	</div>
	<template v-if="viewState=='Table'">
		<JewelryTableFixType
			v-model:items="recordsServer"
			v-model:loading="loading"
		>
			<template #action="{item}">
				<UtilActionMenu
					:actions="actions"
					:item="item"
				/>
			</template>
		</JewelryTableFixType>
	</template>
	<template v-else-if="viewState== 'Grid'">
		<JewelryGridView
			v-model:loading="loading"
			v-model:items="recordsServer"
			v-model:items-per-page="itemsPerPage"
			@selected:code="detailJewelry"
		/>
	</template>
	<v-divider/>
	<div class="d-flex flex-row align-center px-2 py-1">
		<v-spacer/>
		<UtilTablePagination
			deep
			v-model:items-per-page="itemsPerPage"
			v-model:current-page="currentPage"
			v-model:loading="loading"
			:pagination="paginationServer"
			@updated="fetchData"
		/>
	</div>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
		no-click-animation
	>
		<component
			:is="actionComponent"
			v-bind="actionComponentEventProp.prop"
			v-on="actionComponentEventProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>