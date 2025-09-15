<script
	setup
	lang="ts"
>
definePageMeta({
	layout: false,
});

const castKey = useMenu().checkKey('entry:create_by_cast');
const height = computed(() => {
	if (!castKey) return 175;
	return 230
})
const {query} = useRoute()
const {back} = useRouter();
const isCast = ref(false);
const isGrid = ref<boolean>(false)
const entryCategoryId = computed(() => {
	return parseInt(<any>query.category_id)
});

const loading = ref(false);
const itemsPerPage = ref(15);
const currentPage = ref(1);
const items = ref<any[]>([]);

const summary = ref();
const pagination = ref()
const filter = ref<any>({
	sortBy: "updated_at",
	orderDir: "desc",
	castEntryNumber: null
});

const dialog = ref(false);
const selectedItem = ref();

const typeOfDialog = ref<'pickable' | 'submitForm'>('pickable');
const onPick = (item: any) => {
	selectedItem.value = item;
	typeOfDialog.value = 'pickable';
	dialog.value = true;
}
const onCloseDialog = (event: any) => {
	if (event) {
	}
	dialog.value = false;
}
const fetchData = async () => {
	loading.value = true;
	try {
		const {
			records,
			summary: responseSummary,
			pagination: responsePagination
		} = await useJewelry().listJewelryEntryStep({
			...filter.value,
			page: currentPage.value,
			limit: itemsPerPage.value,
		});
		if (records) items.value = records;
		if (summary) summary.value = responseSummary;
		if (pagination) pagination.value = responsePagination;
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
}
const updateFilter = (event: any) => {
	currentPage.value = 1;
	Object.keys(event).forEach(key => {
		filter.value[key] = event[key];
	});
	if (!loading.value) fetchData()
};
const validatePickable = (itemSelected: any, items: any[]): boolean => {
	const selectedId = !!(items.find((item: any) => item.jewelryId === itemSelected.id));
	if (items.length > 0) {
		if (items[0].castId != itemSelected.castId)
			return true;

		if (selectedId)
			return true;
	}

	return false
}
const filterCast = (event: any) => {
	filter.value.castEntryNumber = event
};
const getTotalByKey = (key: string, items: any[]) => {
	return formatNum(items.map((item: any) => item[key]).reduce((acc, item) => parseFloat(acc) + parseFloat(item), 0));
}
const onFormSubmit = () => {
	typeOfDialog.value = 'submitForm';
	dialog.value = true;
}
onMounted(() => {
	if (!isCast.value) fetchData()
});


</script>

<template>
	<EntryCart #="{cartItems, add, remove, reset, assign, validate, isManufacturing}">
		<v-toolbar
			density="compact"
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

		<LogicEntryCategory
			v-if="entryCategoryId"
			:id="entryCategoryId"
			#="{title,color,icon}"
		>
			<div class="d-flex flex-row pa-1 ga-1">
				<div class="flex-fill d-flex flex-column">
					<template
						v-if="castKey"
					>
						<div
							class="d-flex justify-center pb-1"
						>
							<v-btn-toggle
								mandatory
								border
								divided
								v-model="isCast"
								@update:model-value="reset"
							>
								<v-btn
									text="គ្រឿង"
									append-icon="mdi-list-box"
									:value="false"
								></v-btn>
								<v-btn
									text="ពុម្ភ"
									append-icon="mdi-fire"
									:value="true"
								></v-btn>
							</v-btn-toggle>
						</div>
						<v-divider/>
					</template>
					<template v-if="!isCast">
						<JewelryStepEntryFilter
							v-model:loading="loading"
							v-model:is-grid="isGrid"
							@updated:filter="updateFilter"
						>
							<template #cast>
								<div>
									<v-text-field
										width="160"
										:label="$t('entryNumber')+ $t('cast')"
										v-model="filter.castEntryNumber"
										hide-spin-buttons
										hide-details
										clearable
										@keydown.enter="updateFilter"
									/>
								</div>
							</template>
						</JewelryStepEntryFilter>
						<v-divider/>
						<template v-if="loading">
							<UtilLoading/>
						</template>
						<template v-else>
							<v-sheet
								v-if="isGrid"
								:height="$vuetify.display.height - height"
								class="overflow-y-auto d-flex flex-row flex-wrap ga-1 justify-start align-content-start pa-1"
							>
								<JewelryStepEntryCardItem
									v-for="item in (<any[]>items || [])"
									:key="item.id"
									:item
									:disabled="validatePickable(item, cartItems) || item.manufacturingStageStatus === 'BROKEN'"
									@selected="onPick(item)"
								/>
							</v-sheet>
							<JewelryStepEntryTable
								v-else
								:items
								:cart-items="cartItems"
								:height
								@ctrl:click="filterCast"
								@pick="onPick"
							/>
						</template>
						<v-spacer/>
						<v-divider/>
						<div class="pa-1 d-flex flex-row">
							<v-spacer/>
							<UtilTablePagination
								deep
								:pagination
								v-model:items-per-page="itemsPerPage"
								v-model:current-page="currentPage"
								@updated="fetchData"
							/>
						</div>
					</template>
					<template v-else>
						<EntryCartTableCast
							@assign="assign"
							:disabled="cartItems.length > 0"
						/>
					</template>
				</div>
				<v-sheet
					width="700"
					class="d-flex flex-column"
				>
					<!--<editor-fold desc="cart">-->
					<v-sheet
						width="700"
						rounded
						class="bg-indigo-lighten-5"
					>
						<div class="d-flex flex-row justify-space-between align-center px-2">
							<h4 class="pa-3">
								<v-icon
									:color
									:icon
									size="20"
									class="mr-2"
								/>
								{{ title }}
							</h4>
							<v-spacer/>
							<div v-if="isManufacturing">
								<v-alert
									class="cursor-pointer"
									color="primary"
									variant="tonal"
									border="start"
									density="compact"
									@click="filterCast(cartItems[0].castEntryNumber)"
									v-if="cartItems.length > 0"
								>
									<template #default>
										<div class="d-flex flex-row align-center text-body-2 ga-2">
											<v-icon
												icon="mdi-alert-circle"
												class="mr-2"
											/>
											<div class="text-caption">ពុម្ភប្រើប្រាស់សម្រាប់បញ្ជី៖
											</div>
											<b>{{ cartItems[0].castEntryNumber }}</b>
											<v-chip
												color="primary"
												variant="elevated"
												size="small"
											>{{ cartItems[0].castRemark }}
											</v-chip>
										</div>
									</template>
								</v-alert>
							</div>
							<v-btn
								variant="text"
								size="small"
								text="reset"
								append-icon="$reset"
								@click="reset"
							/>
						</div>

						<v-divider class="mx-2"/>
						<v-list
							class="bg-transparent ma-0 pa-0"
							:height="$vuetify.display.height - 160"
						>
							<div
								class="text-center fill-height d-flex flex-column justify-center bg-white mx-2"
								v-if="cartItems.length == 0 "
							>
								<UtilEmptyList
									image="/into.png"
									:text="$t('emptyList') + '!'"
								/>
							</div>
							<template v-if="cartItems.length > 0">
								<v-list-item
									class="px-1 py-0 border-b"
									v-for="(item, index) in <any[]>cartItems"
									:key="item.jewelryId"
								>
									<div
										class="bg-white ga-2 d-flex flex-row justify-space-between align-center pl-2"
									>
										<v-sheet width="20"><b>{{ index + 1 }}.</b></v-sheet>
										<div>
											<UtilJewelryInformation
												elevation="0"
												show-category
												:width="340"
												:hide-weight="true"
												:item
											/>
										</div>
										<v-spacer/>
										<UtilImage
											v-if="item.photoUrl"
											:width="100"
											:height="80"
											:cover="false"
											:src="item.photoUrl"
											:dialog="true"
										/>
										<v-sheet
											width="150"
											class="d-flex flex-column text-caption"
										>
											<div class="d-flex flex-row align-center justify-space-between">
												<pre>{{ $t('weightInit') }}:</pre>
												<b>{{ formatNum(item.weightJeweller) }}</b>
											</div>
											<div class="d-flex flex-row align-center justify-space-between">
												<pre>{{ $t('weightSpare') }}:</pre>
												<b class="text-error">{{ formatNum(item.weightSpare) }}</b>
											</div>
											<div class="d-flex flex-row align-center justify-space-between">
												<pre>{{ $t('weight') }}:</pre>
												<v-chip
													variant="flat"
													size="small"
												>{{ formatNum(item.weightJeweller) }}
												</v-chip>
											</div>
										</v-sheet>
										<div>
											<v-btn
												@click="remove(index)"
												variant="text"
												icon="mdi-close-octagon"
											/>
										</div>
									</div>
								</v-list-item>
							</template>
						</v-list>
						<v-divider class="mx-2"/>
						<div class="pa-2 d-flex flex-row justify-space-between align-center text-body-2">
							<h4>{{ $t('total') }}:</h4>
							<v-sheet
								width="35"
								class="bg-transparent"
							>
								<v-chip
									size="small"
									class="font-weight-bold"
								>{{ cartItems.length }}
								</v-chip>
							</v-sheet>

							<div>{{ $t('weightInit') }}:</div>
							<v-sheet
								class="font-weight-bold bg-transparent ml-1"
								width="50"
							>{{ getTotalByKey('weightInit', cartItems) }}
							</v-sheet>
							<div>{{ $t('weightSpare') }}:</div>
							<v-sheet
								width="40"
								class="text-error font-weight-bold bg-transparent ml-1"
							>{{ getTotalByKey('weightSpare', cartItems) }}
							</v-sheet>
							<div>{{ $t('weightJeweller') }}:</div>
							<v-chip
								size="small"
								variant="flat"
							>{{ getTotalByKey('weightJeweller', cartItems) }}
							</v-chip>
							<v-spacer/>
							<v-btn
								:disabled="!validate"
								width="200"
								variant="elevated"
								append-icon="mdi-send-circle"
								@click="validate ? onFormSubmit(): undefined"
							>{{ $t('give') }}
							</v-btn>
						</div>
					</v-sheet>
					<!--</editor-fold>-->
				</v-sheet>
			</div>
		</LogicEntryCategory>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
		>
			<EntryCartPickable
				v-if="typeOfDialog == 'pickable'"
				:item="selectedItem"
				@close="onCloseDialog"
				@select="(event: any) => {
					dialog = false;
					add(event)
				}"
			/>
			<EntryCartCreate
				v-if="typeOfDialog=='submitForm'"
				:details="cartItems"
				:entry-category-id="entryCategoryId"
				:init="getTotalByKey('weightInit', cartItems)"
				:spare="getTotalByKey('weightSpare', cartItems)"
				:jeweller="getTotalByKey('weightJeweller', cartItems)"
				@close="onCloseDialog"
			/>
		</v-dialog>
	</EntryCart>
</template>

<style scoped>

</style>