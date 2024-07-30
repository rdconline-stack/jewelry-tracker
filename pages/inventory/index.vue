<script setup lang="ts">
import type {Product} from '~/types/inventory';


const items = ref<Product[]>([
	{
		index: 1,
		id: 23,
		typeId: 1,
		categoryId: 1,
		title: 'គ្រឿង Italy',
		color: null,
		avatarUrl: null,
		photoUrls: null,
		createdByProfile: null,
		updatedByProfile: null,
		createdAt: '',
		createdBy: 1,
		updatedAt: '',
		updatedBy: null,
		description: null,
		quantity: 24,
		weight: 4590,
		materialCode: 'k',
		netLevel: 70,
	},
	{
		index: 1,
		id: 23,
		typeId: 1,
		categoryId: 1,
		title: 'គ្រឿង Italy',
		color: null,
		avatarUrl: null,
		photoUrls: null,
		createdByProfile: null,
		updatedByProfile: null,
		createdAt: '',
		createdBy: 1,
		updatedAt: '',
		updatedBy: null,
		description: null,
		quantity: 100,
		weight: 8040,
		materialCode: 'k',
		netLevel: 70,
	},

])
const loading = ref(false);
const fetchItem = () => {
	loading.value = true;
	setTimeout(()=>{
		loading.value = false;
	}, 800)
}
const updateFilter = (filter: any) => {
	fetchItem();
}
</script>

<template>
	<v-data-iterator
		:loading
		:items="items"
	>
		<template #header>
			<InventoryFilter @click="updateFilter" />
			<v-divider/>
		</template>
		<template #default="{items}">
			<v-row no-gutters class="pa-1">
				<v-col cols="2" v-for="item in items" class="pr-1 pb-1">
					<v-card
						height="200"
						border
						elevation="0"
						class="pa-2 text-body-2"
					>
						<div class="d-flex flex-row">
							<div class="d-flex flex-column">
								<div>{{item.raw.typeId}} <span v-if="item.raw.code">({{item.raw.code}})</span></div>
								<div><v-chip label>{{item.raw.categoryId}}</v-chip> <span>{{item.raw.title}}</span></div>
							</div>
						</div>
					</v-card>
				</v-col>
			</v-row>
		</template>
	</v-data-iterator>
</template>

<style scoped>

</style>