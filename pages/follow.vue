<script
	setup
	lang="ts"
>

import {JewelryUnfinishedChart, JewelryUnfinishedTable, UtilCustomerPickable} from "#components";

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
	isManufacturing: true,
})


const {
	data,
	status,
	refresh
} = await useLazyAsyncData('unfinishedJw', () => useJewelry().unfinished({
	onlyMe: onlyMe.value, orderBy: 'updated_at',
	orderDir: 'desc',
}));

const statusAvailable = ref<any[]>([]);
const summary = ref<any>()
const itemsComputed = computed(() => {
	let items = data.value.records;
	items = items.sort((a: any, b: any) => new Date(a.updatedAt) - new Date(b.updatedAt));
	summary.value = data.value.summary;
	if (items && items.length > 0) {
		statusAvailable.value = [...new Set(items.map((item: any) => item.stageStatus))]
	}
	if (status.value === 'success') {
		if (filter.value.status) {
			items = items.filter((item: any) => item.stageStatus === filter.value.status)
		}
		if (filter.value.jwCategory && filter.value.jwCategory.length > 0) {
			items = items.filter((item: any) => filter.value.jwCategory.includes(item.categoryId));
		}
		if (filter.value.isManufacturing == true) {
			items = items.filter((item: any) => item.isManufacturing == true);
		}
		if (filter.value.isManufacturing == false) {
			items = items.filter((item: any) => item.isManufacturing == false);
		}
		if (filter.value.isComplement == true) {
			items = items.filter((item: any) => item.complements.length > 0)
		}
		// if (filter.value.isBroken) {
		// 	items = items.filter(item => item.stageStatus == 'BROKEN')
		// }
		// if (!filter.value.isBroken) {
		// 	items = items.filter(item => item.stageStatus != 'BROKEN')
		// }
		if (filter.value.stages && filter.value.stages.length > 0) {
			items = items.filter((item: any) => filter.value.stages.includes(item.stage))
		}
		if (filter.value.groupId) {
			items = items.filter((item: any) => item.customerGroup.includes(filter.value.groupId))
		}
		if (filter.value.customerId) {
			items = items.filter((item: any) => item.customerId === filter.value.customerId);
		}
		if (filter.value.createdBy) {
			items = items.filter((item: any) => item.createdBy === filter.value.createdBy);
		}
		if (filter.value.search) {
			items = items.filter((item: any) => item.jewelryCode.toLowerCase().includes(String(filter.value.search).toLowerCase()));
		}
		return items;
	} else {
		return [];
	}
});
const printDialog = ref(false);
const componentType = shallowRef();
const propAndEvent = shallowRef({
	event: {},
	prop: {}
});

const updateData = () => {
	propAndEvent.value = {
		event: {},
		prop: {
			items: itemsComputed.value,
		}
	}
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


const updateView = (event: string) => {
	switch (event) {
		case 'table': {
			componentType.value = JewelryUnfinishedTable;
			propAndEvent.value = {
				event: {},
				prop: {
					items: itemsComputed.value,
					summary: summary.value
				}
			}
			break;
		}
		case 'chart': {
			componentType.value = JewelryUnfinishedChart;
			propAndEvent.value = {
				event: {},
				prop: {
					items: itemsComputed.value,
				}
			}
			break;
		}
		case 'group': {
			navigateTo({name: 'follow-group'})
			break;
		}
	}
}


const view = ref<'table' | 'chart'>('table')

onMounted(() => {
	useStaff().list()
	useJewelry().stages();
	useJewelry().currenStatus();
	watch(
		() => status.value === 'success',
		() => {
			propAndEvent.value = {
				event: () => {
				},
				prop: {
					items: itemsComputed.value
				}
			}
		}
	)
	componentType.value = JewelryUnfinishedTable;
})


const printable = computed(() => {
	return true;
});

</script>

<template>
	<div
		v-if="status === 'error'"
		class="pt-5 text-center"
	>
		Fetch error data!!
	</div>
	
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
		<v-responsive
			inline
			min-width="220"
			class="py-3"
		>
			<UtilPickableJewelryCategory
				:multi="true"
				v-model:value="filter.jwCategory"
			/>
		</v-responsive>
		<v-responsive
			inline
			min-width="230"
			class="py-3"
		>
			<v-select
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
			min-width="170"
			class="py-3"
		>
			<v-select
				:label="$t('status')"
				:items="statusAvailable"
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
			max-width="230"
			class="py-3"
		>
			<v-select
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
			min-width="220"
			class="py-3 cursor-pointer"
			@click="onPickCustomer"
		>
			<v-text-field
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
			<!--			<v-select-->
			
			<!--				:items="(data?.summary?.customerIds || [])"-->
			<!--				hide-details-->
			<!--				clearable-->
			<!--				prepend-inner-icon="mdi-card-account-details"-->
			<!--				v-model="filter.customerId"-->
			<!--				@update:model-value="updateData"-->
			<!--			>-->
			<!--				<template #selection="{ item }">-->
			<!--					<LogicCustomer-->
			<!--						:id="item.value"-->
			<!--						#default="{ customerName }"-->
			<!--					>-->
			<!--						-->
			<!--						<div>{{ customerName }}</div>-->
			<!--					</LogicCustomer>-->
			<!--				</template>-->
			<!--				<template #item="{ props, item }">-->
			<!--					<LogicCustomer-->
			<!--						:id="item.value"-->
			<!--						#default="{ customerName, group }"-->
			<!--					>-->
			<!--						<v-list-item-->
			<!--							v-bind="props"-->
			<!--							:title="customerName"-->
			<!--							:subtitle="group"-->
			<!--						>-->
			<!--						-->
			<!--						</v-list-item>-->
			<!--					</LogicCustomer>-->
			<!--				</template>-->
			<!--			</v-select>-->
		</v-responsive>
		<v-responsive
			max-width="220"
			class="py-3"
		>
			<v-text-field
				:label="$t('search')"
				append-inner-icon="$search"
				hide-details
				clearable
				v-model="filter.search"
				@update:model-value="updateData"
			/>
		</v-responsive>
		<v-btn
			variant="tonal"
			color="error"
			icon="mdi-restart"
			@click="refresh"
		/>
		<v-dialog
			v-model="printDialog"
			width="1000"
		>
			<template v-slot:activator="{ props: activatorProps }">
				<v-btn
					v-bind="activatorProps"
					v-if="printable"
					icon="mdi-printer"
				></v-btn>
			</template>
			<PrintUnfinishedJewelry :items="itemsComputed"/>
		</v-dialog>
		<v-spacer/>
		<v-btn-toggle
			mandatory
			variant="flat"
			border
			divided
			rounded
			color="indigo"
			v-model="view"
			@update:model-value="updateView"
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
			/>
		</v-btn-toggle>
	</div>
	<v-divider/>
	<div
		v-if="status === 'pending'"
	>
		<UtilLoading/>
	</div>
	<div v-if="status === 'success'">
		<component
			:is="componentType"
			v-bind="propAndEvent.prop"
		/>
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