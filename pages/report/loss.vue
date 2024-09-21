<script
	setup
	lang="tsx"
>

import {useDisplay} from "vuetify";

const types = ref<any[]>([
	{
		value: 'type',
		icon: 'mdi-ring',
		key: 'jewelryCategoryId'
	},
	{
		value: 'grade',
		icon: 'mdi-ruler-square',
		key: 'jewelryGrade',
	},
	{
		value: 'entry',
		icon: 'mdi-list-box-outline',
		key: 'entryCategoryId'
	}
]);
const mapType = computed(() => {
	const mapT: any = {}
	types.value.forEach(t => {
		mapT[t.key] = t
	})
	return mapT
})
const height = computed(() => useDisplay().height.value - 234);
const loading = ref(false);
const filter = ref<any>({
	type: 'entryCategoryId',
	isNet: false,
	startDate: null,
	endDate: null,
})

const headerComputed = computed(() => {
	const headers: any[] = [
		{
			title: $t('use'),
			key: 'weight_jeweller',
			align: 'end'
		},
		{
			title: $t('debris'),
			key: 'debris',
			align: 'end'
		},
		{
			title: $t('loss'),
			key: 'loss',
			align: 'end'
		},
		{
			title: $t('compare'),
			key: 'compare',
			sortable: false,
			align: 'end'
		}
	];
	return [{
		title: $t(mapType.value[filter.value.type].value),
		key: filter.value.type,
		width: 230,
		sortable: false,
		fixed: true,
	}].concat(headers);
})


const items = [
	{
		jewelryCategoryId: 'RDN-ខ្សែក',
		entryCategoryId: 'ប្រទាក់',
		jewelryGrade: 'A1',
		
		
		weight_jeweller: 2544,
		weight_update: 5,
		weight_added_material: 5,
		weight_added_stone: 5,
		weight_remaining_material: 5,
		weight_remaining_material_audit: 5,
		weight_remaining_stone: 5,
		weight_loss: 5,
		weight_jeweller_total: 5,
		loss_remaining_audit_percent: 5,
		loss_percent: 5,
		remaining_audit_percent: 5,
		
		weight_net_jeweller: 5,
		weight_net_added_material: 5,
		weight_net_added_stone: 5,
		weight_net_remaining_material: 5,
		weight_net_remaining_material_audit: 5,
		weight_net_remaining_stone: 5,
		weight_net_update: 5,
		weight_net_loss: 5,
		weight_net_jeweller_total: 5,
		net_loss_remaining_audit_percent: 5,
		net_loss_percent: 5,
		net_remaining_audit_percent: 5
	},
	{
		jewelryCategoryId: 'RDRM-ចិញ្ចៀនប្រុស',
		entryCategoryId: 'ខាត់',
		jewelryGrade: 'B1',
		
		
		weight_jeweller: 5,
		weight_update: 5,
		weight_added_material: 5,
		weight_added_stone: 5,
		weight_remaining_material: 5,
		weight_remaining_material_audit: 5,
		weight_remaining_stone: 5,
		weight_loss: 5,
		weight_jeweller_total: 5,
		loss_remaining_audit_percent: 5,
		loss_percent: 5,
		remaining_audit_percent: 5,
		
		weight_net_jeweller: 5,
		weight_net_added_material: 5,
		weight_net_added_stone: 5,
		weight_net_remaining_material: 5,
		weight_net_remaining_material_audit: 5,
		weight_net_remaining_stone: 5,
		weight_net_update: 5,
		weight_net_loss: 5,
		weight_net_jeweller_total: 5,
		net_loss_remaining_audit_percent: 5,
		net_loss_percent: 5,
		net_remaining_audit_percent: 5
	},
	{
		jewelryCategoryId: 'RDN-ក្រវិល',
		entryCategoryId: 'ដាំ',
		jewelryGrade: 'A2',
		
		
		weight_jeweller: 5,
		weight_update: 5,
		weight_added_material: 5,
		weight_added_stone: 5,
		weight_remaining_material: 5,
		weight_remaining_material_audit: 5,
		weight_remaining_stone: 5,
		weight_loss: 5,
		weight_jeweller_total: 5,
		loss_remaining_audit_percent: 5,
		loss_percent: 5,
		remaining_audit_percent: 5,
		
		weight_net_jeweller: 5,
		weight_net_added_material: 5,
		weight_net_added_stone: 5,
		weight_net_remaining_material: 5,
		weight_net_remaining_material_audit: 5,
		weight_net_remaining_stone: 5,
		weight_net_update: 5,
		weight_net_loss: 5,
		weight_net_jeweller_total: 5,
		net_loss_remaining_audit_percent: 5,
		net_loss_percent: 5,
		net_remaining_audit_percent: 5
	},

];
const fetchData = async () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false;
	}, 2000)
}
const WeightWithPercent = defineComponent({
	props: {
		weight: Number,
		percent: Number,
	},
	render: (props: any) => {
		return <div class={'d-flex flex-column align-end ga-1 py-1'}>
			<div>{formatNumber(props.weight)}</div>
			<v-chip
				color="success"
				class="font-weight-bold"
				density="comfortable"
				size="small"
				rounded
				variant="tonal"
			>{props.percent} %
			</v-chip>
		</div>
	}
})
onMounted(async () => {
	await fetchData()
})
</script>

<template>
	<client-only>
		<teleport to="#report-loss">
			<div class="d-flex flex-row ga-2">
				<v-checkbox
					label="លោហះសុទ្ធ100%"
					density="comfortable"
					hide-details
					v-model="filter.isNet"
					color="indigo"
					:class="{'text-indigo font-weight-bold':filter.isNet}"
				></v-checkbox>
				<v-btn-toggle
					selected-class="font-weight-bold bg-indigo"
					variant="elevated"
					border
					mandatory
					divided
					v-model="filter.type"
				>
					<v-btn
						v-for="type in types"
						:key="type.value"
						:prepend-icon="type.icon"
						:text="$t(type.value)"
						:value="type.key"
					/>
				</v-btn-toggle>
			</div>
		</teleport>
	</client-only>
	
	<v-data-table
		:height
		:headers="headerComputed"
		:items
		:loading
		hover
		fixed-header
		fixed-footer
		disabled-footer
	>
		<template #[`item.${filter.type}`]="{value}">
			<b>{{ value }}</b>
		</template>
		<template #item.debris="{value, item}">
			<WeightWithPercent
				:weight="item.weight_jeweller"
				:percent="item.net_loss_percent"
			/>
		</template>
		<template #item.weight_jeweller="{value, item}">
			<WeightWithPercent
				:weight="value"
				:percent="item.net_loss_percent"
			/>
		</template>
		<template #tfoot="{columns}">
			<tfoot>
			<tr>
				<td
					class="pa-0 ma-0 bg-indigo-lighten-5"
					v-for="(c,i) in columns"
				>
					<v-sheet
						class="fill-height d-flex flex-row align-center justify-end border-e border-t border-b pr-2 bg-transparent"
					>
						<WeightWithPercent
							v-if="i > 0"
							:percent="23"
							:weight="50389"
						/>
						<div v-else>{{ $t('total') }}:</div>
					</v-sheet>
				</td>
			</tr>
			</tfoot>
			<v-divider/>
		</template>
		<template #bottom></template>
	</v-data-table>
</template>

<style scoped>

</style>