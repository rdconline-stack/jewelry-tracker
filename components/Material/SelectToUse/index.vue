<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
	label?: string
	density?: 'compact' | 'comfortable' | 'default';
	hideDetail?: true;
}

defineProps<Props>();
const emits = defineEmits(['selected', 'clear']);
const dialog = ref(false);
const preSelectItem = ref<any>();
const selectItem = ref<any>();
const loading = ref(false);
const headers = ref<Header[]>([
	{
		title: $t('info'),
		key: 'info',
		sortable: false,
		width: 400
	},
	{
		title: $t('stock'),
		key: 'quantity',
		sortable: false,
		align: 'end'
	}
]);
const items = ref<any[]>();
const categoryMap = ref<any>({})
const getStockMaterial = async () => {
	loading.value = true;
	const res = await useMaterial().listInventoryMaterial(true, {onlyMe: true});
	if (res) {
		items.value = res.value
	}
	loading.value = false
}
const selectFromList = (event: any) => {
  preSelectItem.value = event[0];
}

const onPick = () => {
	if (preSelectItem.value) {
		selectItem.value = preSelectItem.value;
		dialog.value = false
		emits('selected', selectItem.value)
	}
}
const onClear = () => {
	preSelectItem.value = null;
	selectItem.value = null;
	emits('clear');
}
onMounted(async () => {
	categoryMap.value = (await useMaterial().categoryCategoryMap()).value;
	await getStockMaterial();
})
</script>

<template>
	<v-text-field
		:density="density"
		:hide-details="hideDetail"
		variant="outlined"
		readonly
	>
		<template #append-inner>
			<div class="font-weight-bold" v-if="selectItem">
				{{ selectItem?.quantity }}
			</div>
		</template>
		<template #default>
			<div class="d-flex flex-row align-center">
				<div v-if="!selectItem">
					{{ label || 'place prop label' }}
				</div>
				<div v-if="selectItem">
					<v-chip label size="small"
					        class="font-weight-bold"
					        variant="elevated"
					        v-if="selectItem?.categoryId"
					        color="indigo-lighten-5"
					        elevation="1"
					>{{ categoryMap[selectItem?.categoryId].title }}
					</v-chip>
					<span>-{{ selectItem.title }}</span>
					<UtilMaterialView
						:code="selectItem.materialCode"
						:level="selectItem.netLevel"
					/>
				</div>
			</div>
		</template>
		
		<template #append>
			<v-btn
				v-if="!selectItem"
				variant="elevated"
				icon="mdi-selection-drag"
				color="success"
				@click="dialog = true"
			></v-btn>
			<v-btn
				v-else-if="selectItem"
				variant="elevated"
				icon="mdi-select-remove"
				color="error"
				@click="onClear"
			></v-btn>
		
		</template>
	</v-text-field>
	<div>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
		>
			<v-card>
				<v-card-title
					class="text-body-2 font-weight-bold d-flex ga-3 align-center pa-3"
				>
					<v-icon>mdi-database-arrow-left-outline</v-icon>
					{{$t('selectMaterialToUse')}}
				</v-card-title>
				<v-divider></v-divider>
				<v-card-text class="pa-0">
					<v-data-table-virtual
						fixed-header
						height="500"
						:headers="headers"
						:items="items"
						:loading="loading"
						return-object
						show-select
						hover
						select-strategy="single"
						@update:model-value="selectFromList"
					>
						<template #no-data>
							<div>
								<UtilEmpty
									:title="$t('noData')"
								/>
							</div>
						</template>
						<template #loading>
							<v-skeleton-loader type="list-item-two-line@2"></v-skeleton-loader>
						</template>
						<template #item.info="{item}">
							<v-card height="70" elevation="5" class="my-1 pl-2 d-flex flex-column justify-center">
								<div class="pl-2">
									<v-chip label size="small"
									        class="font-weight-bold"
									        variant="elevated"
									        v-if="item.categoryId"
									        color="indigo-lighten-5"
									        elevation="1"
									>{{ categoryMap[item.categoryId].title }}
									</v-chip>
									<span>{{ item.title }}</span>
								</div>
								<div>
									<UtilMaterialView
										:level="item.netLevel"
										:code="item.materialCode"
									></UtilMaterialView>
								</div>
							</v-card>
						</template>
						<template #item.quantity="{value}">
							<strong>{{ value }}</strong>
						</template>
					</v-data-table-virtual>
				</v-card-text>
				<v-divider></v-divider>
				<v-card-actions>
					<v-btn
						variant="text"
						text="close"
						@click="()=> {
                                dialog = false
                                selectItem = null
                            }"
					></v-btn>
					<v-spacer></v-spacer>
					<v-btn
						variant="elevated"
						elevation="5"
						:text="$t('pick')"
						color="primary"
						append-icon="mdi-select-drag"
						:disabled="!preSelectItem"
						@click="onPick"
					></v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>