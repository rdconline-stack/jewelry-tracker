<script
	setup
	lang="ts"
>
import {UtilParentCategoryJewelry, UtilPickableStaff} from "#components";


const prop = defineProps<{
	summary: any,
	items: any[]
}>();
const emit = defineEmits<{
	(e: 'refresh'): void
}>()

const designers = computed(() => {
	return [...new Set(prop.items.map((item: any) => item.modelingStaff))].filter(item => item != null)
})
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


const statusMap = useState<any>('CurrentStatusStage', () => {
	return {}
});
//Dynamic dialog component!

const dialog = ref(false);
const componentPickable = shallowRef()

const propAndEventPickable = shallowRef({
	event: {},
	prop: {}
})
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


const updateData = () => {
	
}
</script>

<template>
	<div class=" d-flex flex-row justify-start align-center ga-2 pl-3 overflow-x-auto">
		<v-checkbox
			color="success"
			hide-details
			v-model="filter.isManufacturing"
			@update:model-value="updateData"
		>
			<template #label>
				<span class="text-body-2">គ្រឿងផលិត</span>
			</template>
		</v-checkbox>
		<v-checkbox
			color="error"
			hide-details
			v-model="filter.isComplement"
			@update:model-value="updateData"
		>
			<template #label>
				<span class="text-body-2">{{ $t('complement') }}</span>
			</template>
		</v-checkbox>
		<div>
			<JewelryUtilGradeSelect
				v-model="filter.grade"
				hide-details
			/>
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
			class="pa-0"
		>
			
			<JewelryUtilStage
				hide-details
				multiple
				v-model="filter.stages"
				:exclude-index="[8]"
			/>
		</div>
		<!--		<div
				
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
				</div>-->
		<div class="mr-4">
			<CustomerUtilSelect
				:filter-groups="summary?.customerGroups"
				:filter-customer-ids="summary?.customerIds"
				v-model:group="filter.groupId"
				v-model:customer-id="filter.customerId"
				hide-details
			/>
		</div>
		<div
			class="pa-3"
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