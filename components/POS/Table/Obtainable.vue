<script setup lang="ts">
import type {ObtainableItem} from "~/types/pos";
import type {Header} from "~/types/type";

const filter = ref<any>()
const loading = ref(false);
const itemPerPage = ref(15);
const serverItems = ref<ObtainableItem[]>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index'
	}
])
const fetchItem = async () => {
	loading.value = true;
	const data = await usePOS().list(filter.value);
	if (data){
		serverItems.value = data;
	}
	loading.value = false;
};
</script>

<template>
	<v-data-table-server
		v-model:items-per-page="itemPerPage"
		:headers
		:loading
		:items="serverItems"
		:items-length="serverItems?.length || 0"
		:items-per-page-text="$t('itemsPerPageText')"
		:height="$vuetify.display.height - 185"
	>
		<template #top>
			<div class="d-flex flex-row align-center">
				<v-responsive max-width="220" class="pa-3">
					<v-text-field
						:label="$t('search')"
						variant="outlined"
						density="comfortable"
						hide-details
					></v-text-field>
				</v-responsive>
				<v-btn
					:loading
					:disabled="loading"
					icon="mdi-magnify"
					@click="fetchItem"
				></v-btn>
			</div>
			<v-divider />
		</template>
		<template #no-data>
			<UtilEmpty />
		</template>
		<template #loading>
			<v-skeleton-loader
				type="list-item-two-line@2"
			/>
		</template>
		
	</v-data-table-server>
</template>

<style scoped>

</style>