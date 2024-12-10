<script
	setup
	lang="ts"
>
import {JewelryStockCancel, JewelryStockExport} from "#components";


const roleState = computed(() => useAuthCheck('global_inventory'));
const accounts = useState<any[]>('jewelryHolders', () => []);
const selectAccount = ref(['all']);
const filterItem = ref<any>({
	onlyMe: false,
	movementStatus: null,
	holderId: null,
	search: null
})
const accountMap = computed(() => {
	if (selectAccount.value[0] === 'all') {
		return 'All';
		
	} else {
		let map: any = {};
		accounts.value.forEach(acc => {
			map[acc.holderId] = acc
		})
		return map
	}
});


const drawer = ref(false);
const dialog = ref(false);

const selectedItem = ref<any>()

const disableExport = computed(() => {
	return selectedItem.value?.movementStatus == 'pending';
})
const selectedComponent = shallowRef();
const componentEventAndProp = shallowRef({
	event: {},
	prop: {}
});
const currentStatusFilter = ref('all')
const itemsPerPage = ref<number>(30);
const refBtn = ref();

const movementDetail = ref<any[]>([])

const onSelectedItem = (item: any) => {
	drawer.value = true;
	selectedItem.value = item;
}

const filter = () => {
	if (currentStatusFilter.value == 'all') {
		filterItem.value.movementStatus = null
	} else {
		filterItem.value.movementStatus = currentStatusFilter.value
	}
	filterItem.value.onlyMe = !roleState.value
	refBtn.value.click()
}

const onExport = () => {
	selectedComponent.value = JewelryStockExport;
	componentEventAndProp.value = {
		event: {
			close: closeDialog
		},
		prop: {
			item: selectedItem.value
		}
	}
	dialog.value = true
}
const onRewind = () => {
	selectedComponent.value = JewelryStockCancel;
	componentEventAndProp.value = {
		event: {
			close: closeDialog
		},
		prop: {
			item: selectedItem.value,
			id: movementDetail.value[0].id
		}
	}
	dialog.value = true
}
const closeDialog = (event: any) => {
	if (event) {
		drawer.value = false
		refBtn.value.click();
	}
	dialog.value = false
}


const onAccountSelect = (selected: number[]) => {
	const selectedAccId: any = selected[0];
	if (selectedAccId === 'all') {
		filterItem.value.holderId = null
	} else {
		filterItem.value.holderId = selectedAccId
	}
	refBtn.value.click()
}
</script>

<template>
	<div class="d-flex flex-row ">
		<!--<editor-fold desc="List Account">-->
		<v-list
			v-if="roleState"
			variant="flat"
			:height="$vuetify.display.height -98"
			width="330"
			min-width="330"
			class="border-e py-0 overflow-y-auto"
			color="primary"
			select-strategy="single-independent"
			mandatory
			v-model:selected="selectAccount"
			@update:selected="onAccountSelect"
		>
			<v-list-item
				class="font-weight-bold"
				value="all"
				append-icon="mdi-filter-variant"
			>
				<template #title>
					<b class="text-capitalize">all</b>
				</template>
			
			</v-list-item>
			<v-divider/>
			<template v-for="account in accounts">
				<v-list-item
					class="font-weight-bold"
					:title="account.fullName"
					:append-avatar="account.avatarUrl"
					:value="account.holderId"
					:subtitle="`ចំនួន៖ ${account.jewelryCount}`"
				>
					<template #title>
						<span>{{ account.fullname }}</span>
					</template>
					<template #append>
						<div class="pr-2">{{ formatNumber(account.jewelryWeight) }}</div>
						<v-avatar size="50">
							<UtilImage
								:src="account.coverbackground"
								size="64"
							/>
						</v-avatar>
					</template>
				</v-list-item>
				<v-divider/>
			</template>
		</v-list>
		<!--</editor-fold>-->
		
		<!--<editor-fold desc="Jewelry items">-->
		<div class="flex-fill bg-indigo-lighten-5">
			<UtilTableServer
				:item-per-page="itemsPerPage"
				url="/api/inventory/jewelry/list"
				#default="{loading, items, pagination, handlerPagination, movePage, currentPage, onFilter}"
			>
				<div class="d-flex flex-row ga-2 bg-white pb-2">
					<v-responsive
						max-width="200"
						class="pt-2 pl-2"
					>
						<v-btn-toggle
							mandatory
							border
							divided
							v-model="currentStatusFilter"
							@update:model-value="filter"
						>
							<v-btn value="all">{{ $t('all') }}</v-btn>
							<v-btn
								value="pending"
								append-icon="mdi-timer-lock-outline"
							>{{ $t('export') }}
							</v-btn>
						</v-btn-toggle>
					</v-responsive>
					<v-responsive
						max-width="240"
						class="pt-2 pl-2"
					>
						<v-text-field
							:label="$t('search')"
							append-inner-icon="$search"
							hide-details
							v-model="filterItem.search"
							@keydown.enter="onFilter(filterItem)"
						></v-text-field>
					</v-responsive>
					<v-responsive
						max-width="240"
						class="pt-2 pl-2"
					>
						<v-btn
							icon="$search"
							:loading
							:disabled="loading"
							@click="filter"
						/>
					</v-responsive>
				</div>
				<v-divider></v-divider>
				
				<!--<editor-fold desc="Show Account by breadcrum">-->
				<div class="bg-white">
					<v-breadcrumbs
						density="compact"
					>
						<v-breadcrumbs-divider>/</v-breadcrumbs-divider>
						<v-breadcrumbs-item>
							{{
								selectAccount[0] === 'all' ? accountMap : accountMap[selectAccount[0]].fullname
							}}
						</v-breadcrumbs-item>
					</v-breadcrumbs>
				</div>
				<v-divider></v-divider>
				<!--</editor-fold>-->
				
				<v-data-iterator
					:items="(items || [])"
					:items-per-page="itemsPerPage"
					:loading
				>
					<template #no-data>
						<v-sheet
							class="text-center "
							:height="$vuetify.display.height - 263"
						>
							<UtilEmpty :text="$t('noData')"/>
						</v-sheet>
					</template>
					<template #loader>
						<v-sheet
							class="text-center pt-2"
							:height="$vuetify.display.height - 263"
						>
							Loading data!
						</v-sheet>
					</template>
					<template #default="{items}">
						<v-sheet
							class="d-flex flex-row flex-wrap align-content-start align-start ga-1 bg-transparent pa-1 overflow-y-auto"
							:height="$vuetify.display.height - 263"
						>
							<JewelryStockItem
								v-for="item in items"
								:item="item.raw"
								@selected="onSelectedItem(item.raw)"
							/>
						</v-sheet>
						<v-navigation-drawer
							v-model="drawer"
							width="550"
							location="right"
							temporary
						>
							<div>
								<div class="pa-1">
									<v-btn
										v-if="!disableExport"
										color="indigo"
										append-icon="mdi-arrow-up"
										:text="$t('export')"
										@click="onExport"
									/>
									<v-btn
										v-if="disableExport && movementDetail.length > 0"
										color="error"
										variant="tonal"
										append-icon="mdi-delete-variant"
										:text="$t('delete') + $t('transferOut')"
										@click="onRewind"
									/>
								</div>
								<v-divider></v-divider>
								<v-sheet
									class="overflow-y-auto"
									:max-height="$vuetify.display.height - 95"
								>
									<JewelryStockTransaction
										v-if="selectedItem"
										:jewelry="selectedItem"
										v-model:pending="movementDetail"
									/>
								</v-sheet>
							</div>
						
						</v-navigation-drawer>
					</template>
					<template #footer>
						<div class="pa-1 bg-white d-flex flex-row justify-space-between border-t">
							<div></div>
							<button
								ref="refBtn"
								@click="onFilter(filterItem)"
							></button>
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
									:disabled="pagination?.page === pagination?.totalPage || pagination?.totalPage === 1"
									density="comfortable"
									icon="mdi-arrow-right"
									variant="tonal"
									rounded
									@click="movePage(true)"
								></v-btn>
							</div>
						</div>
					</template>
				</v-data-iterator>
			</UtilTableServer>
		
		</div>
		<!--</editor-fold>-->
	</div>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="selectedComponent"
			v-bind="componentEventAndProp.prop"
			v-on="componentEventAndProp.event"
		/>
	</v-dialog>

</template>

<style scoped>

</style>