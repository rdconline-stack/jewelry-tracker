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

const status = ref(['default', 'send', 'pending']);
const items = ref([
	
	{
		jewelryId: 321,
		jewelryCode: 'RDR-0287-SR-002',
		grade: 'B3',
		materialCode: 'K',
		netLevel: 70,
		size: '25',
		currentWeight: 265.35,
		avatarUrl: 'https://i.pinimg.com/564x/c6/29/ab/c629abca7a53ff7f6d5dcb1675c5694f.jpg',
		status: status.value[2]
	},
	{
		jewelryId: 304,
		jewelryCode: 'RDR-0287-SR-002',
		grade: 'B3',
		materialCode: 'K',
		netLevel: 70,
		size: '25',
		currentWeight: 265.35,
		avatarUrl: 'https://i.pinimg.com/736x/83/a3/1b/83a31b3416abe9f8cc2d26c007b2d151.jpg',
		status: status.value[2]
	},
	{
		jewelryId: 39,
		jewelryCode: 'RDR-0287-SR-002',
		grade: 'B3',
		materialCode: 'K',
		netLevel: 70,
		size: '25',
		currentWeight: 265.35,
		avatarUrl: 'https://i.pinimg.com/564x/58/f8/0e/58f80e44de146af44c5e9d640e7cc267.jpg',
		status: status.value[2]
	},
	{
		jewelryId: 345,
		jewelryCode: 'RDR-0287-SR-002',
		grade: 'B3',
		materialCode: 'K',
		netLevel: 70,
		size: '25',
		currentWeight: 265.35,
		avatarUrl: 'https://i.pinimg.com/564x/e7/09/3a/e7093a524ce66d9abe952302bc482fac.jpg',
		status: status.value[2]
	},
	{
		jewelryId: 368,
		jewelryCode: 'RDR-0287-SR-002',
		grade: 'B3',
		materialCode: 'K',
		netLevel: 70,
		size: '25',
		currentWeight: 265.35,
		avatarUrl: 'https://i.pinimg.com/564x/42/0c/41/420c419fc694fb58b73bb1a38d53a68a.jpg',
		status: status.value[2]
	}
])

const onImport = (item: any) => {
	selectedComponent.value = JewelryStockImport;
	componentEventAndProp.value = {
		event: {
			close: () => {
				dialog.value = false
			}
		},
		prop: {
			item: item
		}
	}
	dialog.value = true
}

</script>

<template>
	<div class="d-flex flex-row ga-1 px-2 pb-2">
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
	</div>
	<v-divider/>
	<v-data-iterator
		:items="items"
		:items-per-page="items.length"
	>
		<template #default="{items}">
			<v-sheet
				class="d-flex flex-row flex-wrap align-content-start align-start ga-1 bg-red-lighten-5 pa-1 overflow-y-auto"
				:height="$vuetify.display.height - 205"
			>
				<JewelryStockItem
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