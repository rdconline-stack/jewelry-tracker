<script
	setup
	lang="ts"
>
import {JewelryStockExport} from "#components";

const accounts = ref([
	{
		id: 1,
		fullName: 'ACCOUNT@1',
		avatarUrl: 'https://i.pinimg.com/564x/62/eb/58/62eb58aa76328b0ff524d6a7c21a3193.jpg'
	},
	{
		id: 2,
		fullName: 'ACCOUNT@2',
		avatarUrl: 'https://i.pinimg.com/564x/85/cc/6f/85cc6f5b64aed0e13ebe2e090a2d0f9c.jpg'
	},
	{
		id: 3,
		fullName: 'ACCOUNT@3',
		avatarUrl: 'https://i.pinimg.com/564x/0c/5d/e6/0c5de68c8df9bdf311baa712103d7a8b.jpg'
	},
	{
		id: 4,
		fullName: 'ACCOUNT@4',
		avatarUrl: 'https://i.pinimg.com/564x/4f/a9/f9/4fa9f9916731730fa5530958d3082548.jpg'
	}
]);
const selectAccount = ref(['all']);
const accountMap = computed(() => {
	if (selectAccount.value[0] === 'all') {
		return 'All';
	} else {
		let map = {};
		accounts.value.forEach(acc => {
			map[acc.id] = acc
		})
		return map
	}
});

const status = ref(['default', 'send']);

const drawer = ref(false);
const dialog = ref(false);


const selectedItem = ref()

const selectedComponent = shallowRef();
const componentEventAndProp = shallowRef({
	event: {},
	prop: {}
})

const onSelectedItem = (item: any) => {
	drawer.value = true;
	selectedItem.value = item;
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
const closeDialog = (event: any) => {
	if (event) {
		drawer.value = false
	}
	dialog.value = false
}

const items = ref([
	{
		jewelryId: 123,
		jewelryCode: 'RDN0879-TMR-002',
		grade: 'A1',
		materialCode: 'KW',
		netLevel: 70,
		size: '46*48',
		currentWeight: 1594.7,
		avatarUrl: 'https://i.pinimg.com/564x/72/59/e2/7259e27f673b277b52c2f603d0608d07.jpg',
		status: status.value[0]
	},
	{
		jewelryId: 256,
		jewelryCode: 'RDE0879-SR-002',
		grade: 'A1',
		materialCode: 'K',
		netLevel: 70,
		size: '46*48',
		currentWeight: 523.7,
		avatarUrl: 'https://i.pinimg.com/564x/a5/cd/10/a5cd102e657df802d2f14f4db57283e6.jpg',
		status: status.value[1]
	},
	{
		jewelryId: 300,
		jewelryCode: 'RDE-0287-SR-002',
		grade: 'B1',
		materialCode: 'K',
		netLevel: 70,
		size: '36',
		currentWeight: 125,
		avatarUrl: 'https://i.pinimg.com/564x/b2/30/65/b230658e24ae255acc984473f020b925.jpg',
		status: null
	},
	{
		jewelryId: 321,
		jewelryCode: 'RDR-0287-SR-002',
		grade: 'C1',
		materialCode: 'K',
		netLevel: 70,
		size: '36',
		currentWeight: 216.35,
		avatarUrl: 'https://i.pinimg.com/564x/30/99/57/3099577dff4164610b879666ba8b3c24.jpg',
		status: status.value[1]
	}, {
		jewelryId: 321,
		jewelryCode: 'RDR-0287-SR-002',
		grade: 'B3',
		materialCode: 'K',
		netLevel: 70,
		size: '25',
		currentWeight: 265.35,
		avatarUrl: 'https://i.pinimg.com/564x/c6/29/ab/c629abca7a53ff7f6d5dcb1675c5694f.jpg',
		status: status.value[1]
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
		status: null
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
		status: null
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
		status: null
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
		status: null
	}
])
</script>

<template>
	<div class="d-flex flex-row ">
		<v-list
			variant="flat"
			:height="$vuetify.display.height -98"
			width="280"
			min-width="280"
			class="border-e py-0 overflow-y-auto"
			color="primary"
			select-strategy="single-independent"
			mandatory
			v-model:selected="selectAccount"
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
					:value="account.id"
				>
					<template #title>
						<span>{{ account.fullName }}</span>
					</template>
					<template #append>
						<v-avatar size="50">
							<v-img :src="account.avatarUrl"></v-img>
						</v-avatar>
					</template>
				</v-list-item>
				<v-divider/>
			</template>
		</v-list>
		<div class="flex-fill bg-indigo-lighten-5">
			<div class="d-flex flex-row ga-2 bg-white pb-2">
				<v-responsive
					max-width="240"
					class="pt-2 pl-2"
				>
					<v-text-field
						:label="$t('search')"
						hide-details
					></v-text-field>
				</v-responsive>
			</div>
			<v-divider></v-divider>
			
			<div class="bg-white">
				<v-breadcrumbs
					density="compact"
				>
					<v-breadcrumbs-divider>/</v-breadcrumbs-divider>
					<v-breadcrumbs-item>
						{{
							selectAccount[0] === 'all' ? accountMap : accountMap[selectAccount[0]].fullName
						}}
					</v-breadcrumbs-item>
				</v-breadcrumbs>
			</div>
			<v-divider></v-divider>
			
			<v-data-iterator
				:items="items"
				:items-per-page="items.length"
			>
				<template #default="{items}">
					<v-sheet
						class="d-flex flex-row flex-wrap align-content-start align-start ga-1 bg-transparent pa-1 overflow-y-auto"
						:height="$vuetify.display.height - 236"
					>
						<JewelryStockItem
							v-for="item in items"
							:item="item.raw"
							@selected="onSelectedItem(item.raw)"
						/>
					</v-sheet>
					<v-navigation-drawer
						v-model="drawer"
						width="420"
						location="right"
						temporary
					>
						<div>
							<div class="pa-1">
								<v-btn-group
									variant="flat"
									mandatory
									divided
									border
								>
									<v-btn
										color="indigo"
										append-icon="mdi-arrow-up"
										:text="$t('export')"
										@click="onExport"
									/>
								
								</v-btn-group>
							</div>
							<v-divider></v-divider>
							<JewelryStockTransaction/>
						</div>
					
					</v-navigation-drawer>
				</template>
			</v-data-iterator>
			<div class="pa-1 bg-white">
				Hi
			</div>
		</div>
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