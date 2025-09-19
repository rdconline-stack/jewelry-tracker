<script
	setup
	lang="ts"
>
import {InventoryImportStone, InventoryStoneCreateStock, InventoryStoneDetail} from "#components";
import {useMenu} from "#imports";

const {back} = useRouter();


const filter = ref({
	shapeId: null,
	typeId: null,
	search: null
});
const showPrice = ref(false);
const items = ref<any[]>([]);
const loading = ref(false);

const dialog = ref(false);
const fullscreen = ref(false);
const component = shallowRef();
const bind = shallowRef({
	event: {},
	prop: {},
});

const stockStatus = ref('all');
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
const itemsComputed = computed(() => {
	let itemsFiltered = Array.from(items.value).sort((a, b) => a.length - b.length);
	if (filter.value.search) itemsFiltered = searchStringKey(itemsFiltered, ['code', 'length'], filter.value.search);
	if (filter.value.typeId) itemsFiltered = itemsFiltered.filter(item => item.typeId === filter.value.typeId);
	if (filter.value.shapeId) itemsFiltered = itemsFiltered.filter(item => item.shapeId === filter.value.shapeId);
	if (stockStatus.value !== 'all') {
		if (stockStatus.value) {
			itemsFiltered = itemsFiltered.filter(item => item.quantity > 0 || item.weight > 0)
		} else {
			itemsFiltered = itemsFiltered.filter(item => item.quantity == 0 && item.weight == 0)

		}
	}
	return itemsFiltered;
})

const selected = (item: any) => {
	fullscreen.value = true;
	component.value = InventoryStoneDetail;
	bind.value = {
		prop: {
			item: item
		},
		event: {
			close: closeDialog
		}
	}
	if (item) dialog.value = true;
}
const onCreate = () => {
	component.value = InventoryStoneCreateStock;
	fullscreen.value = false;
	bind.value = {
		prop: {},
		event: {
			close: closeDialog
		}
	}
	dialog.value = true;
}
const closeDialog = (event: any) => {
	if (event) {
		filter.value.search = event;
		fetchData()
	}
	dialog.value = false
}
const transaction = (isExport: boolean) => {
	if (!isExport) {
		component.value = InventoryImportStone;
		bind.value = {
			prop: {},
			event: {
				close: closeDialog
			}
		}
	}
	fullscreen.value = true;
	dialog.value = true;
}
onMounted(() => {
	fetchData();
})
onBeforeMount(() => {
	useStone().listShape(true);
	useStone().list(true);

})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				rounded
				class="font-weight-bold"
				text="back"
				variant="tonal"
				prepend-icon="mdi-arrow-left-thick"
				@click="back"
			/>
			<span class="text-body-1 font-weight-bold px-2">{{ $t('management') + $t('stone') }}</span>
		</template>
		<template #append>
			<div class="d-flex flex-row justify-end ga-2 align-center">
				<v-btn-group
					divided
					border
					density="comfortable"
				>
					<v-btn
						append-icon="mdi-arrow-top-right-thick"
						:text="$t('exportStock')"
					/>
					<v-btn
						v-if="useMenu().checkKey('menu_stone:table_import')"
						append-icon="mdi-arrow-bottom-left-thick"
						:text="$t('importStock')"
						@click="transaction(false)"
					/>
				</v-btn-group>
				<v-btn
					rounded
					variant="elevated"
					color="primary"
					append-icon="mdi-plus"
					:text="$t('create') + $t('stock')"
					@click="onCreate"
				></v-btn>
			</div>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row pa-2 ga-2">
		<div>
			<v-btn-toggle
				v-model="stockStatus"
				mandatory
				divided
				border
			>
				<v-btn
					:text="$t('all')"
					value="all"
				></v-btn>
				<v-btn
					:text="$t('noStock')"
					:value="false"
				></v-btn>
				<v-btn
					:text="$t('hasStock')"
					:value="true"
				></v-btn>
			</v-btn-toggle>
		</div>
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
		<v-checkbox
			hide-details
			class="text-body-2"
			density="compact"
			:label="$t('showPrice')"
			v-model="showPrice"
		></v-checkbox>
	</div>
	<v-divider/>
	<v-sheet
		:height="$vuetify.display.height - 165"
		class="bg-indigo-lighten-5"
		:class="loading ?
		 'd-flex flex-column justify-center'
		 : 'd-flex flex-row flex-wrap align-content-start overflow-y-auto ga-1 pa-1'
		"
	>
		<UtilLoading v-if="loading"/>
		<template v-else-if="itemsComputed.length > 0">
			<InventoryStoneCartItem
				v-for="item in itemsComputed"
				:item
				v-model:show-price="showPrice"
				@selected="selected(item)"
			/>
		</template>
		<template v-else-if="itemsComputed.length === 0">
			<div class="flex-fill">
				<UtilEmpty/>
			</div>
		</template>
	</v-sheet>
	<v-dialog
		width="auto"
		persistent
		:transition="false"
		:fullscreen
		v-model="dialog"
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