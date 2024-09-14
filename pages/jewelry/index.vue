<script
	setup
	lang="ts"
>
import JewelryGridView from "~/components/Jewelry/GridView.vue";
import JewelryTableFixType from "~/components/Jewelry/Table/FixType.vue";
import type {GroupsAction} from "~/types/action";
import {JewelryFormAdd, JewelryFormFinish, JewelryProgressAssembly} from "#components";

const filter = ref<any>({
	isManufacturing: null,
	materialCode: null,
	netLevel: null,
	customerGroup: null,
	customerId: null,
	categoryId: null,
	search: null,
});
provide('filter', filter);
const dialog = ref(false);
const viewState = ref<'Grid' | 'Table'>('Table');
const componentState = shallowRef<any>();
const childRef = ref();
const selectedItem = ref();

const dialogComponent = shallowRef();
const dialogComponentEventProp = shallowRef({
	event: {},
	prop: {}
})
const onFilter = () => {
	childRef.value.fetchData();
}
const updateView = (event: 'Grid' | 'Table') => {
	if (event === 'Grid') {
		componentState.value = JewelryGridView
	}
	if (event === 'Table') {
		componentState.value = JewelryTableFixType;
	}
}
const closeDialog = (event: any) => {
	if (event) {
		filter.value.search = event.code;
		childRef.value.fetchData();
	}
	selectedItem.value = null;
	dialog.value = false
	
};
const addJewelry = () => {
	dialogComponent.value = JewelryFormAdd;
	dialog.value = true
	dialogComponentEventProp.value = {
		event: {
			close: closeDialog
		},
		prop: {}
	}
}
const actions = ref<GroupsAction<any>[]>([
	{
		title: $t('entryProgress'),
		icon: 'mdi-progress-star-four-points',
		color: 'indigo',
		
		show: (item: any) => true,
		disable: (item: any) => false,
		onClick: (item: any) => {
			dialogComponent.value = JewelryProgressAssembly;
			dialogComponentEventProp.value = {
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
		
		show: (item: any) => true,
		disable: (item: any) => item.isLocked || item.isManufacturing,
		onClick: (item: any) => {
			dialogComponent.value = JewelryFormAdd;
			dialogComponentEventProp.value = {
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
		title: $t('finished'),
		color: 'orange',
		icon: 'mdi-tag-check-outline',
		show: (item: any) => true,
		disable: (item: any) => {
			return item.isLocked
		},
		onClick: (item: any) => {
			
			dialogComponent.value = JewelryFormFinish;
			dialogComponentEventProp.value = {
				event: {
					close: closeDialog
				},
				prop: {
					item: item
				}
			}
			dialog.value = true
		}
	}
])

onMounted(() => {
	componentState.value = JewelryTableFixType;
	useMaterial().list();
	useJewelry().categories();
})

</script>

<template>
	<div>
		<div class="d-flex flex-row justify-space-between align-center ga-2 pa-3">
			<v-btn-toggle
				v-model="viewState"
				mandatory
				divided
				border
				@update:model-value="updateView"
				selected-class="font-weight-bold bg-indigo"
			>
				<v-btn
					append-icon="mdi-format-list-numbered"
					:text="$t('table')"
					value="Table"
				/>
				<v-btn
					append-icon="mdi-grid-large"
					:text="$t('grid')"
					value="Grid"
				/>
			</v-btn-toggle>
			<JewelryFilterFixType @filter="onFilter"/>
			<div class="flex-fill text-right">
				<v-btn
					variant="elevated"
					elevation="5"
					color="success"
					:text="$t('addJewelryFixType')"
					@click="addJewelry"
				></v-btn>
			</div>
		</div>
		<component
			:is="componentState"
			ref="childRef"
		>
			<template #action="{item}">
				<UtilActionMenu
					:actions="actions"
					:item="item"
				/>
			
			</template>
		</component>
	</div>
	<div>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
			no-click-animation
		>
			<component
				:is="dialogComponent"
				v-bind="dialogComponentEventProp.prop"
				v-on="dialogComponentEventProp.event"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>