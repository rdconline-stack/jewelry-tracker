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
	JewelryGridView,
	JewelryProgressAssembly,
	JewelryTableFixType,
	PrintJeweryLabel
} from "#components";


const dialog = ref(false);

const selectedItem = ref();

const viewState = ref<'Grid' | 'Table'>('Table');
const viewComponent = shallowRef<any>();

const childRef = ref();

const filter = ref<any>({
	onlyMe: false,
	status_stock: null,
	isManufacturing: null,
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
provide('jwFilter', filter);

const actionComponent = shallowRef();
const actionComponentEventProp = shallowRef({
	event: {},
	prop: {}
});


const onFilter = () => {
	childRef.value.refresh();
}
const updateView = (event: 'Grid' | 'Table') => {
	if (event === 'Grid') {
		viewComponent.value = JewelryGridView
	}
	if (event === 'Table') {
		viewComponent.value = JewelryTableFixType;
	}
}
const closeDialog = (event: any) => {
	if (event) {
		console.log(event)
		filter.value.search = event.code
		childRef.value.refresh();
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
const actions = ref<GroupsAction<any>[]>([
	{
		title: 'PRINT LABEL!',
		icon: 'mdi-tag',
		color: 'indigo',
		
		show: (item: any) => item.productionStep == 'FINISHED',
		disable: (item: any) => false,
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
		
		show: (item: any) => true,
		disable: (item: any) => false,
		onClick: (item: any) => {
			actionComponent.value = JewelryProgressAssembly;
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
		title: $t('edit'),
		icon: 'mdi-pencil-circle',
		color: '',
		show: (item: any) => !item.isManufacturing,
		disable: (item: any) => item.isLocked,
		onClick: (item: any) => {
			actionComponent.value = JewelryFormAdd;
			actionComponentEventProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					edit: item
				}
			}
			dialog.value = true
		}
	},
	{
		title: $t('updateInformationJewelry'),
		icon: 'mdi-pencil-circle',
		color: '',
		show: (item: any) => item.productionStep != 'FINISHED',
		disable: (item: any) => false,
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
		title: $t('clone'),
		icon: 'mdi-clipboard-file-outline',
		color: '',
		show: (item: any) => true,
		disable: (item: any) => false,
		onClick: (item: any) => {
			actionComponent.value = JewelryFormAdd;
			actionComponentEventProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					edit: item,
					clone: true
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
			return item.productionStep != 'FINISHED' && useMenu().checkKey('jewelry:can-create-separate')
			
		},
		disable: (item: any) => false,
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
		color: 'orange',
		icon: 'mdi-tag-check-outline',
		show: (item: any) => {
			return item.productionStep != 'FINISHED' && item.initWeight
		},
		disable: (item: any) => {
			return item.isLocked || item.updatedWeight == 0
		},
		onClick: (item: any) => {
			actionComponent.value = JewelryFormFinish;
			actionComponentEventProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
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
			return item.productionStep == 'FINISHED'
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
		disable: (item: any) => false,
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
	updateView('Table');
	useMaterial().list();
	useJewelry().categories();
})

</script>

<template>
	<div class="d-flex flex-row justify-space-between align-center ga-2 px-2 border-b">
		<v-btn-toggle
			v-model="viewState"
			mandatory
			divided
			border
			@update:model-value="updateView"
			selected-class="font-weight-bold bg-indigo"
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
				></v-btn>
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
	<component
		:is="viewComponent"
		ref="childRef"
	>
		<template #action="{item}">
			<UtilActionMenu
				:actions="actions"
				:item="item"
			/>
		
		</template>
	</component>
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