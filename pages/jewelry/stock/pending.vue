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


const itemsPerPage = 50
const refBtn = ref()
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
				@click="onFilter({status: 'pending'})"
			></button>
			<v-responsive
				max-width="240"
				class="pt-2"
			>
				<v-text-field
					:label="$t('search')"
					placeholder="Code"
					hide-details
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
					@click="onFilter({status: 'pending'})"
				/>
			</v-responsive>
		</div>
		<v-divider/>
		<v-data-iterator
			:loading
			:items
			:items-per-page="itemsPerPage"
		>
			<template #default="{items}">
				<v-sheet
					class="d-flex flex-row flex-wrap align-content-start align-start ga-1 bg-red-lighten-5 pa-1 overflow-y-auto"
					:height="$vuetify.display.height - 205"
				>
					<JewelryStockPendingItem
						v-for="item in items"
						:item="item.raw"
						@selected="onImport(item.raw)"
					/>
				</v-sheet>
			</template>
		</v-data-iterator>
		<div class="d-flex flex-row ga-2 pa-2">
			<span>{{ $t('total') }}</span>
		</div>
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