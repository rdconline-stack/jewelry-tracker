<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {GemStonePosCustomPickable} from "#components";

const stoneMap = useState<any>('stoneMap');
const shapeMapById = useState<any>('shapeMapById');
const selectableItems = defineModel('selected', {
	default: [],
})

const isGrid = ref(false);
const filter = ref<any>({
	search: null,
});

const dialog = ref(false);
const componentPickable = shallowRef();
const propAndEvent = shallowRef({
	event: {},
	prop: {}
})

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: 'Code',
		key: 'code',
		sortable: false,
		value: (item: any) => item.code.toUpperCase(),
		width: 120
	},
	{
		title: $t('shape'),
		key: 'shapeId',
		sortable: false,
		value: (item: any) => shapeMapById.value ? shapeMapById.value[item.shapeId].shapeName.toUpperCase() : 'NA',
		width: 120
	},
	{
		title: $t('type'),
		key: 'typeId',
		sortable: false,
		value: (item: any) => stoneMap.value ? stoneMap.value[item.typeId].name : 'NA'
	},
	{
		title: $t('color'),
		key: 'color',
		sortable: false
	},
	{
		title: $t('size'),
		key: 'size',
		sortable: false,
	},
	{
		title: $t('weight') + '(Carat)',
		key: 'weight',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('quantity') + '(PCS)',
		key: 'quantity',
		sortable: false,
		align: 'end'
	}

])

const {data, status, refresh} = await useLazyAsyncData('gem_stock', () => useStone().listStock(true));


const items = computed(() => {
	if (status.value == 'success' && data.value) {
		let filterData = data.value
		if (filter.value.search) {
			//@ts-ignore
			filterData = filterData?.filter(item => item.code.includes(filter.value.search.toUpperCase()));
		}
		return filterData
	}
	return []
});

const onRow = (a: any, b: any) => {
	console.log(a.type)
	componentPickable.value = GemStonePosCustomPickable;
	propAndEvent.value = {
		event: {
			close: () => {
				dialog.value = false
			},
			selected: (item: any) => {
				selectableItems.value.push({...item})
				dialog.value = false
			}
		},
		prop: {
			item: b.item
		}
	}
	dialog.value = true
}

</script>

<template>
	<div class="d-flex flex-row ga-2 pb-2 pl-2">
		<v-responsive
			class="pt-2"
			max-width="100"
		>
			<v-btn-toggle
				mandatory
				border
				divided
				v-model="isGrid"
			>
				<v-btn
					icon="mdi-list-box"
					:value="false"
				></v-btn>
				<v-btn
					icon="mdi-widgets-outline"
					:value="true"
					disabled
				></v-btn>
			</v-btn-toggle>
		</v-responsive>
		<v-responsive
			max-width="220"
			class="pt-2"
		>
			<v-text-field
				placeholder="code.."
				:label="$t('search')"
				v-model="filter.search"
				hide-details
			></v-text-field>
		</v-responsive>
		<v-responsive
			max-width="50"
			class="pt-2"
		>
			<v-btn
				@click="refresh"
				:loading="status === 'pending'"
				icon="$search"
			/>
		</v-responsive>
	
	</div>
	<v-divider/>
	<div v-if="!isGrid">
		<v-data-table-virtual
			fixed-header
			hover
			:height="$vuetify.display.height - 115"
			:loading="status === 'pending'"
			:items="items || []"
			:headers
			@click:row="onRow"
		>
			<template #item.index="{index}">
				{{ index + 1 }}.
			</template>
			<template #item.code="{value}">
				<v-hover #default="{isHovering, props}">
					<div
						:class="{'font-weight-bold cursor-pointer': isHovering}"
						v-bind="props"
					>{{ value }}
					</div>
				</v-hover>
			</template>
			<template #header.shapeId="{column}">
				{{ column.title }}
				<v-icon
					size="small"
					icon="mdi-shape-plus-outline"
				/>
			</template>
			<template #header.typeId="{column}">
				{{ column.title }}
				<v-icon
					size="small"
					icon="mdi-diamond-stone"
				/>
			</template>
			<template #header.size="{column}">
				{{ column.title }}
				<v-icon
					size="small"
					icon="mdi-diameter"
				/>
			</template>
			<template #item.size="{item}">
				<b>{{ item.length }} mm</b>
				<span v-if="!shapeMapById[item.shapeId].isWidthEqual">x {{ item.width }}</span>
			</template>
			<template #item.weight="{item}">
				<div>{{ formatNumber(item.weight, 'standard', 2) }}</div>
				<v-chip
					size="small"
					color="indigo"
					v-if="item.priceAsWeight"
				><b>{{ formatNumber(item.priceAsWeight, 'standard', 1) }} $</b>/ct
				</v-chip>
			</template>
			<template #item.quantity="{item}">
				<div>{{ formatNumber(item.quantity, 'standard', 0) }}</div>
				<v-chip
					size="small"
					color="indigo"
					v-if="item.priceAsQuantity"
				><b>{{ formatNumber(item.priceAsQuantity, 'standard', 1) }} $</b>/p
				</v-chip>
			</template>
		</v-data-table-virtual>
	</div>
	<v-data-iterator
		:items="items || []"
		v-if="isGrid"
	>
		<template #header>
			{{ isGrid }}
		</template>
	</v-data-iterator>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<component
			:is="componentPickable"
			v-bind="propAndEvent.prop"
			v-on="propAndEvent.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>