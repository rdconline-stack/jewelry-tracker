<script
	setup
	lang="ts"
>
import {InventoryStoneCreateStock} from "#components";

withDefaults(defineProps<{
	minusHeight?: number,
}>(), {
	minusHeight: 122,
})
const emit = defineEmits<{
	(e: 'selected', item: any): void
}>();
const carts = defineModel('carts', {
	default: []
})
const filter = ref<any>({
	shapeId: null,
	typeId: null,
	search: null
});
const loading = ref(false);
const items = ref<any[]>([]);
const itemsComputed = computed(() => {
	let itemsFiltered = Array.from(items.value).sort((a, b) => a.length - b.length);
	if (filter.value.search) itemsFiltered = searchStringKey(itemsFiltered, ['code', 'length'], filter.value.search);
	if (filter.value.typeId) itemsFiltered = itemsFiltered.filter(item => item.typeId === filter.value.typeId);
	if (filter.value.shapeId) itemsFiltered = itemsFiltered.filter(item => item.shapeId === filter.value.shapeId);
	return itemsFiltered;
})
const fetchData = async () => {
	loading.value = true;
	try {
		const data = await useStone().listStock(true);
		if (data) items.value = data;
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
}
const valid = (item: any): boolean => {
	return carts.value.some(c => c.stoneId === item.id || c.id == item.id)
}
const select = (item: any) => {
	if (!valid(item)) {
		emit('selected', item);
	}
};
const dialog = ref(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});
const createStock = () => {
	component.value = InventoryStoneCreateStock;
	bind.value = {
		prop: {},
		event: {
			close: (e: any) => {
				if (e) fetchData();
				dialog.value = false;
			}
		}
	}
	dialog.value = true;
}
onMounted(() => {
	fetchData();
})
</script>

<template>
	<div class="d-flex flex-row align-center pa-2 ga-2">
		<div>
			<InventoryStoneUtilShapeSelect v-model="filter.shapeId"/>
		</div>
		<div>
			<InventoryStoneUtilTypeSelect
				v-model="filter.typeId"
			/>
		</div>
		<div>
			<v-text-field
				min-width="180"
				append-inner-icon="$search"
				hide-details
				:label="$t('search')"
				v-model="filter.search"
			/>
		</div>
		<div>
			<v-btn
				icon="$search"
				@click="fetchData"
			/>
		</div>
		<v-spacer/>
		<v-btn
			v-if="useMenu().checkKey('menu_stone:create_by_stock_usage')"
			:text="$t('create')+$t('stock')"
			@click="createStock"
		/>
	</div>
	<v-divider/>
	<v-sheet
		:height="$vuetify.display.height - minusHeight"
		class="bg-indigo-lighten-5"
		:class="loading ?
		 'd-flex flex-column justify-center align-center'
		 : 'd-flex flex-row flex-wrap align-content-start overflow-y-auto ga-1 pa-1'
		"
	>
		<UtilLoading v-if="loading"/>
		<template v-else-if="itemsComputed.length > 0">
			<InventoryStoneCartItem
				v-for="item in itemsComputed"
				:item
				:show-price="false"
				:picked="valid(item)"
				@selected="select(item)"
			/>
		</template>
		<template v-else-if="itemsComputed.length === 0">
			<div class="flex-fill justify-center">
				<UtilEmpty/>
			</div>
		</template>
	</v-sheet>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>