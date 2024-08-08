<script setup lang="ts">
import type {MaterialRate} from "~/types/pos";
import type { Header } from "~/types/type";

const materialRates = ref<MaterialRate[]>([
	{
		title: 'មាស',
		materialCode: 'K',
		bid: 2335,
		bidPercent: 0.1,
		ask: 2936,
		askPercent: 0.2,
		updatedAt: new Date('2024-08-07').toString()
	},
	{
		title: 'មាសស',
		materialCode: 'KW',
		bid: 2335,
		bidPercent: 0.1,
		ask: 2936,
		askPercent: 0.2,
		updatedAt: new Date('2024-08-07').toString()
	},
	{
		title: 'ប្រាក់',
		materialCode: 'S',
		bid: 25,
		bidPercent: -0.2,
		ask: 45,
		askPercent: 0.5,
		updatedAt: new Date('2024-08-05').toString()
	}
]);
const materialRateState = useState<MaterialRate[]>('materialRateState', () => materialRates.value);
const headers =ref<Header[]>([
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		width: 200
	},
	{
		title: $t('material'),
		key: 'title',
		sortable: false
	},
	{
		title: $t('code'),
		key: 'materialCode'
	},
	{
		title: $t('ask'),
		key: 'ask',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('bid'),
		key: 'bid',
		sortable: false,
		align: 'end'
	},
	{
		title: '',
		key: 'action',
		sortable: false,
		align: 'end'
	}
])
const dialog = ref(false);
const active = ()=>{
	dialog.value = true;
}
const colorUpDown = (value: number) => {
	if(value > 0){
		return 'success'
	}else {
		return 'error'
	}
}
</script>

<template>
	<slot :materials="materialRates" :active="active"></slot>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
		no-click-animation
	>
		<v-card >
			<v-card-title class="text-body-2 font-weight-bold d-flex flex-row ga-2 align-center">
				<v-icon icon="mdi-chart-line" />
				<span>{{ $t('tableMaterialRate') }}</span>
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-0">
				<v-data-table-virtual
					:headers
					:items="materialRates"
				>
					<template #item.updatedAt="{value}">
						<UtilDateView
							:date="value"
							format="DD/MM/YYYY hh:mm A"
							:show-day="true"
						/>
					</template>
					<template #item.materialCode="{value}">
						<v-chip
							class="font-weight-bold"
							:color="usePOS().materialColor(value)"
							:text="value"
						/>
					</template>
					<template #item.ask="{value, item}">
						<div>
							<v-chip size="x-small" variant="flat" :color="colorUpDown(item.askPercent)">{{item.askPercent}}%</v-chip>
							<b class="ml-1">{{ value }}</b>
						</div>
					</template>
					<template #item.bid="{value, item}">
						<div>
							<v-chip size="x-small" variant="flat" :color="colorUpDown(item.bidPercent)">{{item.bidPercent}}%</v-chip>
							<span class="ml-1">{{ value }}</span>
						</div>
					</template>
					<template #item.action="{item}">
						<v-btn variant="text" icon="mdi-update"
						/>
					</template>
				</v-data-table-virtual>
			</v-card-text>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="dialog=false"
				/>
				<v-spacer/>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>