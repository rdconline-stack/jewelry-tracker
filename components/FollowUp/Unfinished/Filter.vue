<script
	setup
	lang="ts"
>
import {UtilCustomerPickable, UtilParentCategoryJewelry, UtilPickableStaff} from "#components";


const summary = defineModel<any>('summary', {
	required: true,
	default: {}
});
const designers = defineModel<Array<string>>('modeling-staff', {
	default: []
});
const statusAvailable = defineModel<Array<string>>('statues', {
	default: []
});

const grades = defineModel<Array<{
	title: string,
	qty: number,
}>>('grades', {
	default: []
});

const stageMap = useState<any>('StageJewelryMap');

const statusMap = useState<any>('CurrentStatusStage', () => {
	return {}
});

const filter = defineModel<any>('filter',
	{
		default: {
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
			customerFilter: summary.value?.customerIds
		}
	}
	dialog.value = true;
}


const updateData = () => {

}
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
			<v-select
				min-width="120"
				:label="$t('grade')"
				:items="grades"
				hide-details
			>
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
		<div
		>
			<v-select
				v-if="summary.stages"
				min-width="180"
				:label="$t('stage')"
				:items="(summary?.stages ?? [])"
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
		</div>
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
				v-model="filter.search"
				@update:model-value="updateData"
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
		
		
		<!--		<v-btn-toggle-->
		<!--			mandatory-->
		<!--			variant="flat"-->
		<!--			border-->
		<!--			divided-->
		<!--			rounded-->
		<!--			color="indigo"-->
		<!--			v-model="view"-->
		<!--		>-->
		<!--			<v-btn-->
		<!--				append-icon="$menu"-->
		<!--				:text="$t('table')"-->
		<!--				value="table"-->
		<!--			>-->
		<!--			-->
		<!--			</v-btn>-->
		<!--			<v-btn-->
		<!--				:text="$t('chart') + $t('inactive')"-->
		<!--				append-icon="mdi-chart-bar"-->
		<!--				value="chart"-->
		<!--			></v-btn>-->
		<!--			<v-btn-->
		<!--				append-icon="mdi-face-agent"-->
		<!--				:text="$t('group')"-->
		<!--				value="group"-->
		<!--				to="/follow-group"-->
		<!--			/>-->
		<!--		</v-btn-toggle>-->
	</div>
	<div>{{ grades }}</div>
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