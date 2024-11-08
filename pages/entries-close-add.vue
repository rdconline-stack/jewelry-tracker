<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const {back} = useRouter();

const itemPerPage = (25);
const filter = ref({
	status: 'closable',
	
	entryNumber: null
});


const selectedItem = ref()

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('entryNumber'),
		key: 'entryNumber',
		sortable: false,
	}
])

const currentPage = ref(1);


</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				class="font-weight-bold"
				color="indigo"
				prepend-icon="mdi-arrow-left"
				rounded
				variant="tonal"
				:text="$t('return')"
				@click="back"
			></v-btn>
			<span class="text-body-1 font-weight-bold ml-3">{{
					$t('close') + $t('entry') + $t('jeweller') + $t('add')
				}} </span>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row">
		<v-sheet class="flex-fill">
			<UtilTableServer
				:item-per-page="itemPerPage"
				url="/api/entry/list"
				#="{items,loading,onFilter,pagination, handlerPagination}"
			>
				<v-data-table-server
					fixed-header
					return-object
					show-select
					v-model="selectedItem"
					v-model:page="currentPage"
					:headers
					:height="$vuetify.display.height - 225"
					:items-length="pagination?.totalRecord || 0"
					:items
					:loading
					:items-per-page-text="$t('itemsPerPageText')"
					v-model:items-per-page="itemPerPage"
					@update:page="page => {
						handlerPagination({page: page})
					}"
				>
					<template #top>
						<div class="d-flex flex-row align-center ga-2 px-2 pb-2">
							<v-responsive
								max-width="220"
								class="pt-2"
							>
								<v-text-field
									:label="$t('search')"
									hide-details
									append-inner-icon="$search"
									v-model="filter.entryNumber"
									@keydown.enter="()=>{
										onFilter(filter);
										currentPage=1
									}"
								/>
							</v-responsive>
							<div class="pt-2">
								<v-btn
									:loading
									:disabled="loading"
									icon="$search"
									@click="onFilter(filter)"
								></v-btn>
							</div>
						</div>
						<v-divider/>
					</template>
					<template #no-data>
						<UtilEmpty/>
					</template>
				
				</v-data-table-server>
			</UtilTableServer>
		</v-sheet>
		<v-sheet
			height="900"
			width="400"
			min-width="400"
			class="bg-amber-lighten-5 overflow-y-auto"
		>
			{{ selectedItem ? selectedItem.length : 0 }}
		</v-sheet>
	</div>
</template>

<style scoped>

</style>