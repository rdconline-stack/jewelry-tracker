<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const statues = ref([
	{
		title: $t('export'),
		icon: 'mdi-arrow-top-right-bold-outline',
		color: 'indigo',
		value: 'pending',
	},
	{
		title: $t('import'),
		icon: 'mdi-arrow-bottom-left-bold-outline',
		color: 'success',
		value: 'accepted',
	},
	{
		title: $t('deleted'),
		icon: 'mdi-delete-variant',
		color: 'error',
		value: 'deleted',
	}
]);
const statusMap = computed(() => {
	let map: any = {}
	statues.value.forEach(st => {
		map[st.value] = st
	})
	return map
})
const itemsPerPage = ref(30);
const btnRef = ref();
const filter = ref({
	status: null,
	search: null
});

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 30,
		sortable: false
	},
	{
		title: $t('execute'),
		key: 'status',
		sortable: false,
	},
	{
		title: $t('jewelryInfo'),
		key: 'jewelry',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('weight') + $t('transferOut'),
		key: 'weight',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('photo') + $t('execute'),
		key: 'photoUrls',
		sortable: false,
		align: 'center',
		fixed: true
	},
	{
		title: $t('transferOut') + $t('by'),
		key: 'createdByProfile',
		sortable: false
	},
	{
		title: $t('transferOut') + $t('at'),
		key: 'createdAt',
		sortable: false
	},
	{
		key: 'icon',
		align: 'center',
		sortable: false
	},
	{
		title: $t('accept') + '/' + $t('deleted') + $t('by'),
		key: 'updatedByProfile',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('accept') + '/' + $t('deleted') + $t('at'),
		key: 'updatedAt',
		sortable: false,
		align: 'end',
		value: (item: any) => {
			if (item.status == 'accepted') {
				return item.acceptedAt
			}
			if (item.status == 'deleted') {
				return item.deletedAt
			}
			return ''
		}
	},
])
onMounted(() => {
	btnRef.value.click()
})

</script>

<template>
	<UtilTableServer
		:item-per-page="itemsPerPage"
		url="/api/inventory/jewelry/movement"
		#default="{loading, items, pagination, handlerPagination, movePage, currentPage, onFilter}"
	>
		
		<v-data-table-server
			hover
			:headers
			:items
			:loading
			:height="$vuetify.display.height - 210"
			:items-length="pagination?.totalRecord || 0"
			fixed-header
		>
			<template #item.status="{value}">
				<v-chip
					label
					:text="statusMap[value].title"
					:color="statusMap[value].color"
					:prepend-icon="statusMap[value].icon"
				></v-chip>
			</template>
			<template #item.jewelry="{item}">
				<div class="d-flex justify-center">
					<UtilJewelryInformation
						:hide-weight="true"
						:width="330"
						:item="item"
					/>
				</div>
			</template>
			<template #item.photoUrls="{value}">
				<div class="d-flex justify-center">
					<UtilPhotos :src="value"/>
				</div>
			</template>
			<template #item.createdByProfile="{value}">
				<UtilUserCreatedByProfile :item="value"/>
			</template>
			<template #item.updatedByProfile="{value}">
				<div class="d-flex justify-end">
					<UtilUserCreatedByProfile
						v-if="value"
						:item="value"
					/>
				</div>
			</template>
			<template #item.createdAt="{value}">
				<UtilDateView
					:date="value"
					format="DD/MM/YYYY hh:mm A"
				/>
			</template>
			<template #item.icon>
				<v-icon icon="mdi-arrow-right-thick"/>
			</template>
			<template #item.updatedAt="{value}">
				<div class="d-flex justify-end">
					<UtilDateView
						v-if="value"
						:date="value"
						format="DD/MM/YYYY hh:mm A"
					/>
				</div>
			</template>
			<template #top>
				<div class="pb-2 pl-2 ga-2 d-flex flex-row">
					<v-responsive
						max-width="360"
						class="pt-2"
					>
						<v-btn-toggle
							border
							divided
							v-model="filter.status"
							@update:model-value="onFilter(filter)"
						>
							<v-btn
								v-for="status in statues"
								:text="status.title"
								:append-icon="status.icon"
								:value="status.value"
								:color="status.color"
							></v-btn>
						</v-btn-toggle>
					</v-responsive>
					
					<v-responsive
						max-width="220"
						class="pt-2"
					>
						
						<v-text-field
							:label="$t('search')"
							hide-details
							v-model="filter.search"
							append-inner-icon="$search"
							@keydown.enter="onFilter(filter)"
						>
						
						</v-text-field>
					</v-responsive>
				</div>
				<v-divider/>
			</template>
			<template #bottom>
				<v-divider/>
				<div class="d-flex flex-row  ga-2 pa-0">
					<button
						ref="btnRef"
						@click="onFilter(filter)"
					></button>
					{{ pagination }}
					<v-spacer/>
					<div class="d-flex text-body-2 align-center justify-end pa-2 ga-2 py-1">
						<div>{{ $t('itemsPerPageText') }}:</div>
						<v-sheet width="95">
							<v-select
								v-model="itemsPerPage"
								variant="outlined"
								density="compact"
								hide-details
								:items="[10,20,30,50,100]"
								@update:model-value="handlerPagination({limit: $event})"
							/>
						</v-sheet>
						<v-btn
							:disabled="currentPage ===  1"
							density="comfortable"
							icon="mdi-arrow-left"
							variant="tonal"
							rounded
							@click="movePage(false)"
						></v-btn>
						
						<div class="mx-2 text-caption">
							{{ $t('pageNumber') }} {{ pagination?.page }} - {{ pagination?.totalPage }} of
							{{ pagination?.totalRecord }}
						</div>
						
						<v-btn
							:disabled="pagination?.page === pagination?.totalPage || pagination?.totalPage == 1"
							density="comfortable"
							icon="mdi-arrow-right"
							variant="tonal"
							rounded
							@click="movePage(true)"
						></v-btn>
					</div>
				</div>
			</template>
		</v-data-table-server>
	</UtilTableServer>
</template>

<style scoped>

</style>