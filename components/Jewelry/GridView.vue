<script
	setup
	lang="ts"
>
import type {Pagination} from "~/types/pagination";

withDefaults(defineProps<{
	height?: number;
	col?: number;
	isSelected?: boolean;
}>(), {
	height: 175,
	col: 2,
	isSelected: false,
})

const emit = defineEmits<{
	(e: 'selected', item: any | null): void;
}>()
const filter = inject<any>('filter');
const serverItems = ref<any[]>([])
const serverPagination = ref<Pagination | any>();
const currentPage = ref<number>(1);
const serverLimit = ref<number>(30);
const serverTotalRecord = ref<number>(0);
const serverSummary = ref<any>({});
const loading = ref(false);
const selectedItem = ref<any | null>();
const routeDocument = (selectedId: number) => {
	if (selectedId) {
		navigateTo({
			name: 'jewelry-document-id',
			params: {
				id: selectedId
			}
		})
	}
}
const fetchData = async () => {
	loading.value = true;
	selectGem(null);
	filter.value = {...filter.value, limit: serverLimit.value};
	const {records, pagination, summary} = await useJewelry().list({...filter.value});
	if (records) {
		serverItems.value = records || [];
	}
	if (pagination) {
		serverPagination.value = pagination;
		serverLimit.value = serverPagination.value.limit;
		serverTotalRecord.value = serverPagination.value.totalRecord;
	}
	if (summary) {
		serverSummary.value = summary;
	}
	loading.value = false;
}
const handlerPagination = (event: any) => {
	const pageFilter = useUtil().handlePageChange(event, filter.value);
	filter.value = {...filter.value, ...pageFilter};
	fetchData();
}
const movePage = (isForward: boolean) => {
	if (isForward) {
		handlerPagination({page: currentPage.value + 1});
		currentPage.value = currentPage.value + 1;
	} else {
		handlerPagination({page: currentPage.value - 1});
		currentPage.value = currentPage.value - 1;
	}
}
const selectGem = (item: any | null) => {
	selectedItem.value = item;
	emit('selected', selectedItem.value)
}
onMounted(() => {
	fetchData();
	useCustomer().groupList();
	useCustomer().list();
})
defineExpose({
	fetchData,
})
</script>

<template>
	<v-sheet>
		<v-data-iterator
			:items="serverItems"
			:loading="loading"
			:items-per-page="serverLimit"
			class="border"
			@update:page="handlerPagination({page: $event})"
		>
			<template #header>
				<slot name="filter"/>
			</template>
			<template #no-data>
				<v-sheet
					:height="$vuetify.display.height - height"
					class="border-t"
				>
					<UtilEmpty
						:title="$t('noData')"
					/>
				</v-sheet>
			</template>
			<template #loader>
				<v-sheet
					:height="$vuetify.display.height - height"
					class="border-t"
				>
					<v-row
						dense
						class="pa-2"
					>
						<v-col
							v-for="(_, k) in [0, 1, 2,3,4,5]"
							:key="k"
							:cols="col"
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
				<v-sheet
					:height="$vuetify.display.height - height"
					class="overflow-y-auto"
				>
					<v-row
						dense
						class="pa-1 ma-0"
					>
						<v-col
							class="pa-1"
							v-for="item in items"
							:cols="col"
						>
							<v-hover>
								<template #default="{isHovering , props}">
									<v-card
										v-bind="props"
										:elevation="isHovering ? 3 : 0"
										:variant="item.raw.id === selectedItem?.id ? 'tonal' : undefined"
										border
										min-height="200"
									>
										<UtilImage
											cover
											:width="300"
											:height="190"
											:src="item.raw.avatarUrl"
											:dialog="true"
										/>
										<v-card-actions>
											<div
												class="cursor-pointer text-body-2"
												:class="{
													'font-weight-bold text-indigo': isHovering || item.raw.id === selectedItem?.id,
												}"
											>
												{{ item.raw.code }}
											</div>
											<v-spacer></v-spacer>
											<div class="d-flex flex-row align-center">
												<UtilMaterialView
													size="small"
													:code="item.raw.materialCode"
													:level="item.raw.netLevel"
												/>
												<v-btn
													v-if="item.raw.gems"
													text="gem"
												></v-btn>
												<v-btn
													v-if="isSelected"
													:icon="item.raw.id === selectedItem?.id ? '$checkboxOn' : '$checkboxOff'"
													@click="selectGem(item.raw)"
												/>
											</div>
										</v-card-actions>
									</v-card>
								</template>
							</v-hover>
						</v-col>
					</v-row>
				</v-sheet>
			</template>
			<template v-slot:footer>
				<v-divider></v-divider>
				<div class="d-flex text-body-2 align-center justify-end pa-2 ga-2 py-1">
					<div>{{ $t('itemsPerPageText') }}: {{ serverItems.length }}</div>
					<v-sheet width="95">
						<v-select
							variant="outlined"
							density="compact"
							hide-details
							v-model="serverLimit"
							:items="[20,30,50,100]"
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
						{{ $t('pageNumber') }} {{ serverPagination?.page }} - {{ serverPagination?.totalPage }} of
						{{ serverTotalRecord }}
					</div>
					
					<v-btn
						:disabled="serverPagination?.page === serverPagination?.totalPage"
						density="comfortable"
						icon="mdi-arrow-right"
						variant="tonal"
						rounded
						@click="movePage(true)"
					></v-btn>
				</div>
			</template>
		</v-data-iterator>
	</v-sheet>

</template>

<style scoped>

</style>