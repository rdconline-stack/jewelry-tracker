<script
	setup
	lang="ts"
>
import {UtilCustomerPickable, UtilParentCategoryJewelry, UtilPickableStaff} from "#components";


const prop = defineProps<{
	summary: any,
	items: any[]
}>()
const emit = defineEmits<{
	(e: 'refresh'): void
}>()

const designers = computed(() => {
	return [...new Set(prop.items.map((item: any) => item.modelingStaff))].filter(item => item != null)
})
const statusAvailable = [...new Set(prop.items.map((item: any) => item.stageStatus))];
const grades = computed(() => {
	const gradeMap = prop.items.reduce((acc, item) => {
		if (item.grade != null) {
			acc[item.grade] = (acc[item.grade] || 0) + 1;
		}
		return acc;
	}, {} as Record<string, number>);
	
	return Object.entries(gradeMap).map(([grade, qty]) => ({
		title: grade,
		qty
	})).sort((a, b) => a.title.localeCompare(b.title));
})

const stageMap = useState<any>('StageJewelryMap');

const statusMap = useState<any>('CurrentStatusStage', () => {
	return {}
});
const filter = defineModel<any>('filter',
	{
		default: {
			jwCategory: [],
			grade: null,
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
		}
	}
);
//Dynamic dialog component!

const dialog = ref(false);
const componentPickable = shallowRef()

const propAndEventPickable = shallowRef({
	event: {},
	prop: {}
})
const customerName = ref('');
const categoryLabel = ref()

const designerLabel = ref();

const clearFilter = () => {
	const defaultFilter = {
		jwCategory: [],
		grade: null,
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
	}
	Object.keys(defaultFilter).forEach(key => {
		filter.value[key] = defaultFilter[key];
	});
	clearDesigner();
	customerName.value = '';
	categoryLabel.value = '';
	emit('refresh')
}


const pickCategory = () => {
	componentPickable.value = UtilParentCategoryJewelry;
	propAndEventPickable.value = {
		prop: {},
		event: {
			close: (event: any) => {
				if (event) {
					filter.value.jwCategory = event.value
					categoryLabel.value = event.text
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
			title: 'រើសអ្នករចនា',
			icon: 'account-clock',
			designers: designers.value,
		},
		event: {
			close: (event: string) => {
				if (event) {
					filter.value.designer = event
					designerLabel.value = event;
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


const onPickCustomer = () => {
	componentPickable.value = UtilCustomerPickable
	propAndEventPickable.value = {
		event: {
			close: (event: any) => {
				if (event) {
					filter.value.customerId = event.id
					customerName.value = event.name
				}
				dialog.value = false;
			}
		},
		prop: {
			group: filter.value.groupId,
			customerFilter: prop.summary?.customerIds
		}
	}
	dialog.value = true;
}


const updateData = () => {
	
}
</script>

<template>
	<div class="d-flex flex-row justify-start align-center ga-2 pl-3 overflow-x-auto">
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
			<v-select
				min-width="120"
				:label="$t('grade')"
				:items="grades || []"
				hide-details
				item-title="title"
				v-model="filter.grade"
				clearable
			>
				<template #selection="{item}">
					{{ item.title }}
				</template>
				<template #item="{props, item}">
					<v-list-item v-bind="props">
						<template #append>
							<v-chip>{{ item.raw.qty }}</v-chip>
						</template>
					</v-list-item>
				</template>
			</v-select>
		</div>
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
			/>
		</div>
		<div>
			<v-text-field
				min-width="180"
				max-width="220"
				hide-details
				clearable
				:label="$t('type')"
				:model-value="categoryLabel"
				@click:clear="()=> {
					filter.jwCategory = []
					categoryLabel = null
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
		</div>
		<v-responsive
			class="pa-0"
		>
			<v-select
				min-width="150"
				:placeholder="$t('stage')"
				:items="(summary?.stages || [])"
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
		<div
		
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
		</div>
		<div
			class="py-3"
		>
			<v-select
				min-width="90"
				max-width="180"
				:label="$t('group')"
				:items="(summary?.customerGroups || [])"
				hide-details
				clearable
				v-model="filter.groupId"
				@update:model-value="updateData"
				@click:clear="()=> {
					customerName = ''
					filter.groupId = null
					filter.customerId = null
				}"
			/>
		</div>
		<div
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
					customerName = '';
					filter.customerId = null
				}"
			></v-text-field>
		</div>
		<div
			class="py-3"
		>
			<v-text-field
				min-width="200"
				:label="$t('search')"
				append-inner-icon="$search"
				hide-details
				clearable
				autofocus
				v-model="filter.search"
				@update:model-value="updateData"
			/>
		</div>
		<div>
			<v-btn
				append-icon="mdi-restore"
				rounded
				color="accent"
				variant="tonal"
				text="clear"
				@click="clearFilter"
			/>
		</div>
		<!--		<v-btn-->
		<!--			:disabled="status == 'pending'"-->
		<!--			variant="tonal"-->
		<!--			color="error"-->
		<!--			icon="mdi-restart"-->
		<!--			@click="refresh"-->
		<!--		/>-->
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
	
	
	</div>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="componentPickable"
			v-bind="propAndEventPickable.prop"
			v-on="propAndEventPickable.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>