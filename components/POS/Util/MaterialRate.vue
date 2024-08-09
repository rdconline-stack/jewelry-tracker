<script setup lang="ts">
import type {MaterialRate} from "~/types/pos";
import type { Header } from "~/types/type";

const materialRateState = useState<MaterialRate[]>('materialRateState');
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
	if(value >= 0){
		return 'success'
	}
	else {
		return 'error'
	}
}
</script>

<template>
	<slot :materials="materialRateState" :active="active"></slot>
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
					hover
					:headers
					:items="materialRateState"
				>
					<template #item.updatedAt="{value}">
						<div class="py-3">
							<UtilDateView
								:date="value"
								format="DD/MM/YYYY hh:mm A"
								:show-day="true"
							/>
						</div>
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
						<POSFormUpdateMaterial
							:material-rate="item"
							#default="{active}"
						>
							<v-btn
								variant="text"
								icon="mdi-update"
								@click="active"
							/>
						</POSFormUpdateMaterial>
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