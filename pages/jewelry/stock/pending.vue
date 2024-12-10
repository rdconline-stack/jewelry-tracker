<script
	setup
	lang="ts"
>

import {JewelryStockImport} from "#components";

const dialog = ref(false);

const selectedComponent = shallowRef();
const componentEventAndProp = shallowRef({
	event: {},
	prop: {}
})

const filter = ref({
	status: 'pending',
	search: null
})

const itemsPerPage = 50
const refBtn = ref();
const onImport = (item: any) => {
	selectedComponent.value = JewelryStockImport;
	componentEventAndProp.value = {
		event: {
			close: (event: any) => {
				if (event) {
					refBtn.value.click();
				}
				dialog.value = false
			}
		},
		prop: {
			item: item
		}
	}
	dialog.value = true
}

onMounted(() => {
	refBtn.value.click()
	
})

</script>

<template>
	<UtilTableServer
		:item-per-page="itemsPerPage"
		url="/api/inventory/jewelry/movement"
		#default="{loading, items, pagination, handlerPagination, movePage, currentPage, onFilter}"
	>
		<div class="d-flex flex-row ga-1 px-2 pb-2">
			<button
				ref="refBtn"
				@click="onFilter(filter)"
			></button>
			<v-responsive
				max-width="240"
				class="pt-2"
			>
				<v-text-field
					:label="$t('search')"
					placeholder="Code"
					hide-details
					v-model="filter.search"
					@keydown.enter="onFilter(filter)"
				></v-text-field>
			</v-responsive>
			<v-responsive
				max-width="240"
				class="pt-2"
			>
				<v-btn
					:loading
					:disabled="loading"
					icon="$search"
					@click="onFilter(filter)"
				/>
			</v-responsive>
		</div>
		<v-divider/>
		<v-data-iterator
			:loading
			:items
			:items-per-page="itemsPerPage"
		>
			<template #loader>
				<v-sheet
					class="text-center pt-4"
					:height="$vuetify.display.height - 210"
				>
					Loading data!!
				</v-sheet>
			</template>
			<template #no-data>
				<v-sheet
					class="text-center pt-4"
					:height="$vuetify.display.height - 210"
				>
					<UtilEmpty :text="$t('noData')"/>
				</v-sheet>
			</template>
			<template #default="{items}">
				<v-sheet
					class="d-flex flex-row flex-wrap align-content-start align-start ga-1 bg-red-lighten-5 pa-1 overflow-y-auto"
					:height="$vuetify.display.height - 210"
				>
					<JewelryStockPendingItem
						v-for="item in items"
						:item="item.raw"
						@selected="onImport(item.raw)"
					/>
				</v-sheet>
			</template>
			<template #footer>
				<v-divider/>
				<div class="d-flex flex-row  ga-2 pa-0">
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
		</v-data-iterator>
	</UtilTableServer>
	<v-dialog
		width="auto"
		persistent
		v-model="dialog"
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