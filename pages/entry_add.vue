<script
	setup
	lang="ts"
>

definePageMeta({
	layout: false,
});

const {query} = useRoute()
const {back} = useRouter();
const isGrid = ref<boolean>(false)
const entryCategoryId = computed(() => {
	return parseInt(<any>query.category_id)
});
const loading = ref(false);
const itemsPerPage = ref(25);
const currentPage = ref(1);

const items = ref<any[]>();
const summary = ref();
const pagination = ref()

const filter = ref<any>({
	limit: itemsPerPage.value,
	page: currentPage.value,
	sortBy: "updated_at",
	orderDir: "desc"
});
const itemsComputed = computed<any>(() => items.value || [])

const dialog = ref(false);
const selectedItem = ref();
const onPick = (item: any) => {
	selectedItem.value = item;
	dialog.value = true;
}
const onCloseDialog = (event: any) => {
	if (event) {
	
	}
	dialog.value = false;
	
}
const getFetch = async () => {
	loading.value = true;
	const res = await useJewelry().listJewelryEntryStep(filter.value);
	if (res) {
		items.value = res.records;
		summary.value = res.summary;
		pagination.value = res.pagination;
	}
	loading.value = false;
}
const updateFilter = (event: any) => {
	currentPage.value = 1;
	filter.value = {...filter.value, ...event, page: currentPage.value};
	getFetch()
};
const updatePagination = () => {
	filter.value = {...filter.value, limit: itemsPerPage.value, page: currentPage.value};
	getFetch()
};
const validatePickable = (item: any, items: any[]) => {
	if (items.length) {
		return (items[0].castId === item.castId);
	}
	return false;
}
onMounted(() => {
	getFetch()
})

</script>

<template>
	<EntryCart #="{cartItems, add, remove}">
		<LogicEntryCategory
			v-if="entryCategoryId"
			:id="entryCategoryId"
			#="{title,color,icon,isPhotoRequired}"
		>
			<v-toolbar
				density="compact"
				:color
			>
				<template #prepend>
					<v-btn
						class="font-weight-bold"
						:text="$t('cancel')"
						prepend-icon="mdi-arrow-left-circle-outline"
						rounded
						variant="tonal"
						@click="back"
					/>
					<h4 class="ml-2">{{ $t('createNewEntry') }}</h4>
				</template>
			</v-toolbar>
			<div class="d-flex flex-row pa-1 ga-1">
				<div class="flex-fill d-flex flex-column">
					<JewelryStepEntryFilter
						v-model:loading="loading"
						v-model:is-grid="isGrid"
						@updated:filter="updateFilter"
					/>
					<v-divider/>
					<template v-if="loading">
						<UtilLoading/>
					</template>
					<template v-if="!loading">
						<v-sheet
							v-if="isGrid"
							:height="$vuetify.display.height - 174"
							class="overflow-y-auto d-flex flex-row flex-wrap ga-1 justify-start align-content-start pa-1"
						>
							<JewelryStepEntryCardItem
								v-for="item in itemsComputed"
								:key="item.id"
								:item
								:disabled="validatePickable(item, cartItems)"
								@selected="onPick(item)"
							>
							</JewelryStepEntryCardItem>
						</v-sheet>
						<JewelryStepEntryTable
							v-else
							:items="itemsComputed"
							:cartItems
							@pick="onPick"
						>
						</JewelryStepEntryTable>
					</template>
					<v-spacer/>
					<v-divider/>
					<div class="pa-1 d-flex flex-row">
						<v-spacer/>
						<UtilTablePagination
							:pagination
							v-model:items-per-page="itemsPerPage"
							v-model:current-page="currentPage"
							@updated="updatePagination"
						/>
					</div>
				</div>
				<div class="d-flex flex-column">
					<!--<editor-fold desc="cart">-->
					<v-sheet
						min-width="700"
						rounded
						class="bg-indigo-lighten-5 "
					>
						<h4 class="pa-3">
							<v-icon
								:color
								:icon
								size="20"
								class="mr-2"
							/>
							{{ title }}
						</h4>
						<v-divider class="mx-2"/>
						<v-list
							class="bg-transparent"
							:height="$vuetify.display.height - 160"
						>
							<div
								class="text-center fill-height d-flex flex-column justify-center bg-white mx-2"
								v-if="cartItems.length == 0 "
							>
								<UtilEmpty
									image="/into.png"
									:text="$t('emptyList') + '!'"
								/>
							</div>
							<template v-if="cartItems.length > 0">
								<v-list-item>
								
								</v-list-item>
							</template>
						</v-list>
						<v-divider class="mx-2"/>
						<div class="pa-2 d-flex flex-row justify-space-between align-center ga-1">
							<pre>{{ $t('total') }}:</pre>
							<v-chip
								size="small"
								class="font-weight-bold"
							>{{ cartItems.length }}
							</v-chip>
							<v-spacer/>
							<v-btn
								width="200"
								variant="elevated"
								append-icon="mdi-send-circle"
							>{{ $t('give') }}
							</v-btn>
						</div>
					</v-sheet>
					<!--</editor-fold>-->
				</div>
			</div>
		</LogicEntryCategory>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
		>
			<EntryCartPickable
				:item="selectedItem"
				@close="onCloseDialog"
			/>
		</v-dialog>
	</EntryCart>
</template>

<style scoped>

</style>