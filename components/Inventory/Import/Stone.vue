<script
	setup
	lang="ts"
>
import {InventoryImportAdd, InventoryImportStoneDetail} from "#components";

const emit = defineEmits<{
	(e: 'close', res?: any): void
}>();

const filter = ref<any>({
	typeId: null,
	shapeId: null,
	startDate: null,
	endDate: null,
	search: null,
})

const itemsPerPage = ref(15);
const currentPage = ref(1);

const items = ref<any[]>([]);
const pagination = ref<any>();

const dialogComponent = shallowRef();
const dialogBind = shallowRef({
	prop: {},
	event: {}
});
const dialog = ref(false)

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 50
	},
	{
		title: $t('entryNumber'),
		key: 'code',
	},
	{
		title: $t('type'),
		key: 'importType',
		sortable: false,
	},
	{
		title: $t('weight') + '(ct)',
		key: 'weight',
		sortable: false,
		value: (item: any) => formatNum(sumKeys(item.details, ['weight']), 'standard', 2) + 'ct'
	},
	{
		title: $t('quantity') + '(p)',
		key: 'quantity',
		align: 'end',
		sortable: false,
		value: (item: any) => formatNum(sumKeys(item.details, ['quantity'])) + 'p'
	},
	{
		title: $t('totalPrice'),
		align: 'end',
		key: 'total',
		sortable: false,
		value: (item: any) => formatCurrency(sumKeys(item.details, ['totalPrice']))
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		align: 'center',
		sortable: false,
	},

	{
		title: $t('updatedAt'),
		align: 'end',
		key: 'updatedAt',
		sortable: false,

	}
]

const loading = ref(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});
const selectItem = ref(null);

const updateDate = (event: any) => {
	filter.value.startDate = defaultDateFormat(event.start);
	filter.value.endDate = defaultDateFormat(event.end);
}
const fetchData = async () => {
	loading.value = true;
	try {
		const {records, pagination: p, amount} = await useStone().listImport({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value,
		});
		if (records) items.value = records;
		if (p) pagination.value = p;
	} catch (err) {
		console.log(err);
	} finally {
		loading.value = false;
	}
}
const onFilter = () => {
	currentPage.value = 1;
	if (!loading.value) fetchData();
}
const selected = (a: any, b: any) => {
	selectItem.value = b.item
	component.value = InventoryImportStoneDetail;
	bind.value = {
		prop: {
			item: b.item
		},
		event: {}
	}
}
const rowCell = (event: any) => {
	if (!selectItem.value) return;
	const index = selectItem.value.index;
	const rowIndex = event.item.index;
	return rowIndex === index ? {
		class: 'bg-indigo-lighten-5'
	} : ''
}
const createBuy = () => {
	dialogComponent.value = InventoryImportAdd;
	dialogBind.value = {
		prop: {},
		event: {
			close: (e: any) => {
				if (e) {
					onFilter()
					selectItem.value = null
				}
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
onMounted(() => {
	fetchData();
})
</script>

<template>
	<v-card>
		<v-toolbar>
			<template #prepend>
				<v-btn
					prepend-icon="mdi-close"
					text="close"
					rounded
					variant="tonal"
					class="font-weight-bold"
					@click="emit('close')"
				></v-btn>
				<span class="font-weight-bold px-2">{{ $t('table') + $t('importStock') + $t('stone') }}</span>
			</template>
			<template #append>
				<v-btn
					color="success"
					variant="elevated"
					rounded
					text="ទិញបន្ថែម"
					append-icon="mdi-import"
					@click="createBuy"
				/>
			</template>
		</v-toolbar>
		<div class="d-flex flex-row ga-2 pa-0">
			<v-data-table-virtual
				density="compact"
				class="flex-fill"
				fixed-header
				hover
				:headers
				:loading
				:items
				:height="$vuetify.display.height - 165"
				@click:row="selected"
				:row-props="rowCell"
			>
				<template #top>
					<div class="pa-2 d-flex flex-row ga-2">
						<div>
							<InventoryStoneUtilTypeSelect v-model="filter.typeId"/>
						</div>
						<div>
							<InventoryStoneUtilShapeSelect v-model="filter.shapeId"/>
						</div>
						<div>
							<UtilDateRange @select="updateDate"></UtilDateRange>
						</div>
						<div>
							<v-text-field
								hide-details
								min-width="200"
								:label="$t('search')"
								append-inner-icon="$search"
								@keydown.enter="onFilter"
								v-model="filter.search"
							/>
						</div>
						<div>
							<v-btn
								icon="$search"
								@click="onFilter"
							/>
						</div>
					</div>
					<v-divider/>
				</template>
				<template #no-data>
					<UtilEmpty/>
				</template>
				<template #loading>
					<UtilLoading/>
				</template>
				<template #item.code="{item, value}">
					<div class="d-flex flex-column align-start">
						<v-badge
							floating
							content="បានលុប"
							color="error"
							:model-value="item.isDeleted"
						>
							<div class="text-body-2 font-weight-bold text-primary">{{ value }}</div>
						</v-badge>
						<div
							class="text-caption"
							v-if="item.reference"
						>{{ item.reference }}
						</div>
					</div>
				</template>
				<template #item.createdAt="{item}">
					<div class="d-flex justify-center">
						<UtilUserCreatedByProfile
							:item="item.createdByProfile"
							:date="item.createdAt"
							:show-time-ago="true"
						/>
					</div>
				</template>
				<template #item.updatedAt="{item}">
					<div class="d-flex justify-end">
						<UtilUserCreatedByProfile
							v-if="item.updatedAt"
							:item="item.updatedByProfile"
							:date="item.updatedAt"
							:show-time-ago="true"
						/>
					</div>
				</template>
				<template #bottom>
					<v-divider/>
					<UtilTablePagination
						deep
						:pagination
						v-model:current-page="currentPage"
						v-model:items-per-page="itemsPerPage"
						@updated="fetchData"
					/>
				</template>
			</v-data-table-virtual>
			<v-sheet
				min-width="700"
				max-width="700"
				border
				class="mr-2 mt-2"
				rounded
				:height="$vuetify.display.height - 65"
			>
				<component
					v-if="selectItem"
					:is="component"
					v-bind="bind.prop"
				/>
			</v-sheet>
		</div>
	</v-card>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
		fullscreen
	>
		<component
			:is="dialogComponent"
			v-bind="dialogBind.prop"
			v-on="dialogBind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>