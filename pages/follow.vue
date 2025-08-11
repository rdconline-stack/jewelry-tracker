<script
	setup
	lang="ts"
>

import {
	JewelryUnfinishedChart,
	JewelryUnfinishedTable,
	UtilCustomerPickable,
	UtilParentCategoryJewelry,
	UtilPickableStaff
} from "#components";

const onlyMe = ref(false);
const stageMap = useState<any>('StageJewelryMap');
const statusMap = useState<any>('CurrentStatusStage', () => {
	return {}
});

const customerName = ref()
const filter = ref<any>({
	jwCategory: [],
	isComplement: false,
	isBroken: false,
	createdBy: null,
	stages: [],
	status: null,
	groupId: null,
	customerId: null,
	search: null,
	designer: null,
	isManufacturing: true,
})


const {
	data,
	status,
	refresh
} = await useLazyAsyncData('unfinishedJwTable', () => useJewelry().unfinished({
	onlyMe: onlyMe.value, orderBy: 'updated_at',
	orderDir: 'desc',
}));
const jwCategories = useState<any[]>('jewelryCategories', () => {
	return []
});
const itemsWithParent = computed(() => {
	return (data.value.records || []).map((item: any) => {
		const parentCategory = jwCategories.value.find((cat: any) => cat.id == item.categoryId);
		return {
			categoryParentId: parentCategory?.parentId ?? item.categoryId,
			...item,
		}
	});
})


const statusAvailable = ref<any[]>([]);
const summary = ref<any>();
const designers = ref<Array<string>>([]);
const itemsComputed = computed(() => {
	let items: any[] = [];
	if (status.value === 'success') {
		items = itemsWithParent.value;
		summary.value = data.value.summary;
		statusAvailable.value = [...new Set(items.map((item: any) => item.stageStatus))]
		designers.value = [...new Set(items.map((item: any) => item.modelingStaff))].filter(item => item);
	}
	items = items.sort((a: any, b: any) => new Date(a.updatedAt) - new Date(b.updatedAt));
	// if (filter.value.status) {
	// 	items = items.filter((item: any) => item.stageStatus === filter.value.status)
	// }
	// if (filter.value.designer) {
	// 	items = items.filter((item: any) => item.modelingStaff === filter.value.designer)
	// }
	// if (filter.value.jwCategory && filter.value.jwCategory.length > 0) {
	// 	items = items.filter((item: any) => filter.value.jwCategory.includes(item.categoryId));
	// }
	// if (filter.value.isManufacturing == true) {
	// 	items = items.filter((item: any) => item.isManufacturing == true);
	// }
	// if (filter.value.isManufacturing == false) {
	// 	items = items.filter((item: any) => item.isManufacturing == false);
	// }
	// if (filter.value.isComplement == true) {
	// 	items = items.filter((item: any) => item.complements.length > 0)
	// }
	// if (filter.value.stages && filter.value.stages.length > 0) {
	// 	items = items.filter((item: any) => filter.value.stages.includes(item.stage))
	// }
	// if (filter.value.groupId) {
	// 	items = items.filter((item: any) => item.customerGroup.includes(filter.value.groupId))
	// }
	// if (filter.value.customerId) {
	// 	items = items.filter((item: any) => item.customerId === filter.value.customerId);
	// }
	// if (filter.value.createdBy) {
	// 	items = items.filter((item: any) => item.createdBy === filter.value.createdBy);
	// }
	// if (filter.value.search) {
	// 	items = items.filter((item: any) => item.jewelryCode.toLowerCase().includes(String(filter.value.search).toLowerCase()));
	// }
	return items;
});
const printDialog = ref(false);

const updateData = () => {
}
const dialog = ref(false);
const componentPickable = shallowRef()
const propAndEventPickable = shallowRef({
	event: {},
	prop: {}
})
const onPickCustomer = () => {
	componentPickable.value = UtilCustomerPickable
	propAndEventPickable.value = {
		event: {
			close: (event: any) => {
				if (event) {
					filter.value.customerId = event.id
					customerName.value = event.name
					refresh()
				}
				dialog.value = false;
			}
		},
		prop: {
			group: filter.value.groupId,
			customerFilter: summary.value.customerIds
		}
	}
	dialog.value = true;
}


const view = ref<'table' | 'chart' | 'group'>('table');


const categoryLabel = ref()
const designerLabel = ref()
const pickCategory = () => {
	componentPickable.value = UtilParentCategoryJewelry;
	propAndEventPickable.value = {
		prop: {},
		event: {
			close: (event: any) => {
				if (event) {
					filter.value.jwCategory = event.value
					categoryLabel.value = event.text
					refresh()
				}
				dialog.value = false;
				
			}
		},
	}
	dialog.value = true;
}
const pickDesigner = () => {
	componentPickable.value = UtilPickableStaff;
	propAndEventPickable.value = {
		prop: {
			designers: designers.value,
		},
		event: {
			close: (event: string) => {
				if (event) {
					filter.value.designer = event
					designerLabel.value = event;
					refresh()
				}
				dialog.value = false;
				
			}
		},
	}
	dialog.value = true;
}
const clearDesigner = () => {
	designerLabel.value = null
	filter.value.designer = null
}
// const printable = computed(() => {
// 	return true;
// });
onMounted(() => {
	useJewelry().stages();
	useJewelry().currenStatus();
})


</script>

<template>
	
	<div class="d-flex flex-row justify-start align-center ga-2 px-3">
		<v-checkbox
			color="success"
			:label="$t('គ្រឿងផលិត')"
			hide-details
			class="font-weight-bold"
			v-model="filter.isManufacturing"
			@update:model-value="updateData"
		></v-checkbox>
		<v-checkbox
			color="error"
			:label="$t('complement')"
			hide-details
			class="font-weight-bold"
			v-model="filter.isComplement"
			@update:model-value="updateData"
		></v-checkbox>
		<div>
			<v-btn
				v-if="!designerLabel"
				icon="$designer"
				@click="pickDesigner"
			/>
			<v-chip
				v-else
				:text="designerLabel"
				closable
				@click:close="clearDesigner"
			>
			
			</v-chip>
		</div>
		<v-responsive
			class="py-3"
		>
			<v-text-field
				min-width="180"
				:label="$t('type')"
				hide-details
				clearable
				:model-value="categoryLabel"
				@click:clear="()=> {
					filter.jwCategory = []
					categoryLabel = null
					refresh()
				}"
			>
				<template #append-inner>
					<v-btn
						size="small"
						variant="tonal"
						icon="mdi-arrow-right-circle"
						@click="pickCategory"
					></v-btn>
				</template>
			</v-text-field>
		</v-responsive>
		<v-responsive
			inline
			class="py-3"
		>
			<v-select
				min-width="180"
				:label="$t('stage')"
				:items="(data?.summary?.stages || [])"
				hide-details
				clearable
				chips
				multiple
				v-model="filter.stages"
				@update:model-value="updateData"
			>
				<template #chip="{ props, item }">
					<v-chip
						class="font-weight-bold"
						v-bind="props"
						:color="stageMap[item.value].color"
						:text="$t(stageMap[item.value].title)"
						:append-icon="stageMap[item.value].icon"
					>
					</v-chip>
				</template>
				<template #item="{ props, item }">
					<v-list-item
						v-bind="props"
						:base-color="stageMap[item.value].color"
						:append-icon="stageMap[item.value].icon"
						:title="$t(stageMap[item.value].title)"
					></v-list-item>
				</template>
			</v-select>
		</v-responsive>
		<v-responsive
			inline
			class="py-3"
		>
			<v-select
				:label="$t('status')"
				:items="statusAvailable"
				min-width="130"
				hide-details
				clearable
				chips
				v-model="filter.status"
				@update:model-value="updateData"
			>
				<template #chip="{ props, item }">
					<v-chip
						class="font-weight-bold"
						v-bind="props"
						:color="statusMap[item.value].color"
						:text="$t(statusMap[item.value].title)"
						:append-icon="statusMap[item.value].icon"
					>
					</v-chip>
				</template>
				<template #item="{ props, item }">
					<v-list-item
						v-bind="props"
						:base-color="statusMap[item.value].color"
						:append-icon="statusMap[item.value].icon"
						:title="$t(statusMap[item.value].title)"
					></v-list-item>
				</template>
			</v-select>
		</v-responsive>
		<v-responsive
			class="py-3"
		>
			<v-select
				max-width="180"
				:label="$t('group')"
				:items="(data?.summary?.customerGroups || [])"
				hide-details
				clearable
				v-model="filter.groupId"
				@update:model-value="updateData"
				@click:clear="()=> {
					customerName = null
					filter.groupId = null
					filter.customerId = null
					refresh()
				}"
			/>
		</v-responsive>
		<v-responsive
			class="py-3 cursor-pointer"
			@click="onPickCustomer"
		>
			<v-text-field
				min-width="180"
				readonly
				class="cursor-pointer"
				:disabled="!customerName"
				hide-details
				:model-value="customerName"
				:label="$t('customer')"
				clearable
				@click:clear="()=> {
					customerName = null;
					filter.customerId = null
					refresh()
				}"
			></v-text-field>
		</v-responsive>
		<v-responsive
			class="py-3"
		>
			<v-text-field
				min-width="200"
				:label="$t('search')"
				append-inner-icon="$search"
				hide-details
				clearable
				v-model="filter.search"
				@update:model-value="updateData"
			/>
		</v-responsive>
		<v-btn
			:disabled="status == 'pending'"
			variant="tonal"
			color="error"
			icon="mdi-restart"
			@click="refresh"
		/>
<!--		<v-dialog-->
<!--			v-model="printDialog"-->
<!--			width="1000"-->
<!--		>-->
<!--			<template v-slot:activator="{ props: activatorProps }">-->
<!--				<v-btn-->
<!--					:disabled="status=='pending'"-->
<!--					v-bind="activatorProps"-->
<!--					v-if="printable"-->
<!--					icon="mdi-printer"-->
<!--				></v-btn>-->
<!--			</template>-->
<!--			<PrintUnfinishedJewelry :items="itemsComputed"/>-->
<!--		</v-dialog>-->
		<v-spacer/>
		
		
		<v-btn-toggle
			mandatory
			variant="flat"
			border
			divided
			rounded
			color="indigo"
			v-model="view"
		>
			<v-btn
				append-icon="$menu"
				:text="$t('table')"
				value="table"
			>
			
			</v-btn>
			<v-btn
				:text="$t('chart') + $t('inactive')"
				append-icon="mdi-chart-bar"
				value="chart"
			></v-btn>
			<v-btn
				append-icon="mdi-face-agent"
				:text="$t('group')"
				value="group"
				to="/follow-group"
			/>
		</v-btn-toggle>
	</div>
	<v-divider/>
	<div
		v-if="status === 'pending'"
	>
		<UtilLoading
			text="កំពុងទាញទិន្នន័យគ្រឿងមិនទាន់បញ្ចប់!"
			color="warning"
		/>
	</div>
	<div v-if="status === 'success'">
<!--		<JewelryUnfinishedTable-->
<!--			v-if="view === 'table'"-->
<!--			:items="itemsComputed"-->
<!--			:summary="summary"-->
<!--		/>-->
<!--		<JewelryUnfinishedChart-->
<!--			v-if="view === 'chart'"-->
<!--			:items=" itemsComputed"-->
<!--		/>-->
	
	</div>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentPickable"
			v-bind="propAndEventPickable.prop"
			v-on="propAndEventPickable.event"
		/>
	</v-dialog>
</template>

<style scoped></style>