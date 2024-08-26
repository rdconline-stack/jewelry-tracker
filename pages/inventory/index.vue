<script setup lang="ts">
import type {Product} from '~/types/inventory';
import {InventoryFormCreate} from "#components";

const items = ref<Product[]>();
const filter = ref<any>();
const loading = ref(false);
const itemPerPage = ref<number>(0);
const dialog = ref(false);
const componentType = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {},
})
const fetchItem = async () => {
	loading.value = true;
	const {records, pagination} = await useInventory().list(filter.value);
	if (records) {
		items.value = records;
	}
	loading.value = false;
}

const updateFilter = (event: any) => {
	filter.value = event
	fetchItem();
};
const activeFormStock = () => {
	componentType.value = InventoryFormCreate;
	eventAndProp.value = {
		event: {
			close: closeDialog
		},
		prop: {}
	}
	dialog.value = true;
}
const closeDialog = (event: any) => {
	if (event) {
		fetchItem();
	}
	dialog.value = false
}
const detail = (selectedId: number) => {
	navigateTo({
		name: 'inventory-info-id',
		params: {
			id: selectedId
		}
	})
}
const routeToInvoice = () => {
	navigateTo({
		name: 'pos-invoice'
	})
}
onBeforeMount(async ()=>{
	await useInventory().category();
	await useInventory().type();
})
onMounted(async () => {
	await useCustomer().groupList();
	await useCustomer().list();
	await useMaterial().list();
	await fetchItem();
})

</script>

<template>
	<v-data-iterator
		v-model:items-per-page="itemPerPage"
		:loading
		:items="items"
	>
		<template #header>
			<InventoryFilter @filter="updateFilter">
				<v-btn-group border divided class="mr-2">
					<v-btn
						:text="$t('tableInvoice')"
						@click="routeToInvoice"
					/>
					
					<v-btn
						variant="flat"
						color="indigo"
						append-icon="mdi-plus-circle-outline"
						:text="$t('create') + $t('stock')"
						@click="activeFormStock"
					/>
				</v-btn-group>
			</InventoryFilter>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty
				:opacity="70"
				image="./empty.png"
				:text="$t('noData')"
			/>
		</template>
		<template #loader>
			<v-sheet :height="$vuetify.display.height - 129" class="border-t">
				<v-row dense class="pa-2">
					<v-col
						v-for="(_, k) in [0, 1, 2,3,4,5]"
						:key="k"
						cols="2"
						sm="2"
						xl="2"
					>
						<v-skeleton-loader
							min-height="200"
							class="border"
							type="article"
						></v-skeleton-loader>
					</v-col>
				</v-row>
			</v-sheet>
		</template>
		<template #default="{items}">
			<v-sheet :height="$vuetify.display.height - 121" class="bg-grey-lighten-4">
				<v-row no-gutters class="pa-1">
					<v-col cols="2" v-for="item in items" class="pr-1 pb-1">
						<v-hover #default="{props, isHovering}">
							<v-card
								
								v-bind="props"
								:border="!isHovering"
								:elevation="isHovering? 3 : 0"
								class="text-body-2"
							>
								<div class="d-flex flex-column ga-1 pa-2 pb-0">
									<div class="d-flex flex-row justify-space-between">
										<div v-if="item.raw.code">({{ item.raw.code }})</div>
										<v-spacer></v-spacer>
										<InventoryUtilType
											v-if="item.raw.typeId"
											:id="<number>item.raw.typeId"
											#default="{title, color}"
										>
											<v-chip
												size="small"
												:color
												class="font-weight-bold"
											>
												{{ title }}
											</v-chip>
										</InventoryUtilType>
									</div>
									<v-row dense>
										<v-col
											@click="detail(item.raw.itemId)"
											class="cursor-pointer"
										>
											<InventoryUtilCategory
												:id="<number>item.raw.categoryId"
												#default="{title}"
											>
												<b>
													{{ title }}
												</b>
											</InventoryUtilCategory>
											<span> - {{ item.raw.title }}</span>
											<div>
												<UtilMaterialView
													v-if="item.raw.materialCode"
													:code="item.raw.materialCode"
													:level="item.raw.netLevel"
												/>
											</div>
											<div class="text-caption font-weight-light">
												{{ item.raw.description }}
											</div>
										</v-col>
										<v-col cols="4">
											<UtilImage
												:src="item.raw.avatarUrl || ''"
												:border="false"
												:width="95"
												:height="95"
												:dialog="true"
											/>
										</v-col>
									</v-row>
								</div>
								<v-card-actions>
									<div>{{ $t('weight') }}:<b class="text-deep-orange-darken-3">{{
											item.raw.weight
										}} Tl</b></div>
									<v-spacer/>
									<div> {{ $t('quantity') }}:<b class="text-indigo"> x{{ item.raw.quantity }} pcs</b>
									</div>
								</v-card-actions>
							</v-card>
						</v-hover>
					</v-col>
				</v-row>
			</v-sheet>
		</template>
	</v-data-iterator>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>