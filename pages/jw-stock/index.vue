<script
	setup
	lang="ts"
>

import {
	JWStockComponentChart,
	JWStockComponentFinished,
	JWStockComponentProgress,
	JWStockComponentSale
} from "#components";

const menuValue = ref<string>('progress')
const menus = ref<any[]>(
	[
		{
			title: 'all',
			value: 'chart',
			color: 'blue-grey',
			icon: 'mdi-chart-donut',
		},
		{
			title: 'progress',
			value: 'progress',
			color: 'accent',
			icon: 'mdi-progress-clock',
		},
		{
			title: 'finished',
			value: 'finished',
			color: 'primary',
			icon: 'mdi-plex',
		},
		{
			title: 'sold',
			value: 'sold',
			color: 'success',
			icon: 'mdi-invoice-text-check-outline',
		}
	]
)
const component = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})

const switchComponent = () => {
	eventAndProp.value = {
		event: {},
		prop: {}
	}
	switch (menuValue.value) {
		case 'chart':
			component.value = JWStockComponentChart;
			break;
		case 'progress': {
			component.value = JWStockComponentProgress;
			eventAndProp.value = {
				event: {},
				prop: {
					filterProp: {
						title: `filter-${menuValue.value}`,
						isFinished: false,
					},
				}
			}
			break;
		}
		case 'finished': {
			component.value = JWStockComponentFinished;
			eventAndProp.value = {
				event: {},
				prop: {
					filterProp: {
						title: `filter-${menuValue.value}`,
						productionStep: 'FINISHED',
						findSeller: true
					},
				}
			}
			break;
		}
		case 'sold': {
			component.value = JWStockComponentSale;
			eventAndProp.value = {
				event: {},
				prop: {
					filterProp: {
						title: `filter-${menuValue.value}`,
						stockStatus: 'SOLD',
						findSeller: true
					},
				}
			}
			break;
		}
	}
}
onMounted(() => {
	useJewelry().listGrade(true);
	useJewelry().categories(true);
	useCustomer().groupList(true, true);
	switchComponent();
})
</script>

<template>
	<div class="pa-2 d-flex flex-row align-center px-2">
		<strong>តារាងស្តុកគ្រឿង</strong>
		<v-spacer/>
		<v-btn-toggle
			border
			divided
			mandatory
			v-model="menuValue"
			@update:model-value="switchComponent"
		>
			<v-btn
				v-for="(menu, index) in menus"
				:key="index"
				:color="menu.color"
				:text="$t(menu.title)"
				:append-icon="menu.icon"
				:value="menu.value"
			/>
		</v-btn-toggle>
	</div>
	<v-divider/>
	<v-sheet
		class="pa-2 bg-indigo-lighten-5 overflow-y-auto"
		:height="$vuetify.display.height - 115"
	>
		<keep-alive>
			<component
				v-bind:is="component"
				v-bind="eventAndProp.prop"
				v-on="eventAndProp.event"
			/>
		</keep-alive>
	</v-sheet>
</template>

<style scoped>

</style>