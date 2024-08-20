<script
	setup
	lang="ts"
>

import type {Header} from "~/types/type";

const groupBy: any[] = [{key: 'gluten', order: 'asc'}];
const isGroup = ref(false)
const headers: Header[] = [
	{
		title: 'Dessert (100g serving)',
		align: 'start',
		sortable: false,
		key: 'name',
	},
	{title: 'Calories', key: 'calories'},
	{title: 'Fat (g)', key: 'fat'},
	{title: 'Carbs (g)', key: 'carbs'},
	{title: 'Protein (g)', key: 'protein'},
	{title: 'Iron (%)', key: 'iron'},
];
const items = ref<any[]>([])
</script>

<template>
	<v-data-table-virtual
		fixed-footer
		fixed-header
		:height="$vuetify.display.height - 200"
		:group-by="isGroup ?  groupBy : undefined"
		:headers="headers"
		:items
	>
		<template #top>
			<div class="d-flex flex-row align-center">
				<v-checkbox
					color="indigo"
					hide-details
					label="Group"
					v-model="isGroup"
				></v-checkbox>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template v-slot:group-header="{ item, columns, toggleGroup, isGroupOpen }">
			<tr v-if="isGroup">
				<td :colspan="columns.length">
					<VBtn
						:icon="isGroupOpen(item) ? '$expand' : '$next'"
						size="small"
						variant="text"
						@click="toggleGroup(item)"
					></VBtn>
					<v-chip>{{ item.value ? 'Contains gluten' : 'Gluten free' }}</v-chip>
				</td>
			</tr>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>