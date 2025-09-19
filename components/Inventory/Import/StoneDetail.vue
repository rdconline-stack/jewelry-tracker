<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item: any
}>();
const profile = useState<any>('authProfile', () => {
	return {}
});
const dialog = ref(false)
const print = () => {
	printElement('import-stone-paper')
}
const loading = ref(false);
const cancelImport = async () => {
	loading.value = true
	if (prop.item.id) {
		const res = await useStone().cancelImport({
			id: prop.item.id
		})
		if (res) dialog.value = false
	}
	loading.value = false
}
</script>

<template>
	<div class="d-flex flex-row justify-end pa-1 bg-indigo-lighten-5">
		<v-btn-group
			divided
			border
			density="comfortable"
		>
			<v-btn
				v-if="!item.isDeleted && useMenu().checkKey('menu_stone:delete_import')"
				color="error"
				:text="$t('delete')"
				append-icon="mdi-trash-can"
				@click="dialog=true"
			/>
			<v-btn
				text="print"
				append-icon="mdi-printer"
				@click="print"
			/>
		</v-btn-group>
	</div>
	<v-divider/>
	<div
		class="pa-2"
		id="import-stone-paper"
	>
		<!--<editor-fold desc="Fixed Position">-->
		<div
			class="d-none d-print-block text-medium-emphasis"
			style="position: fixed; bottom: 0; left: 0;  font-size: 11px"
		>
			<v-icon
				size="small"
				icon="$printer"
			/>
			:{{ useDateFormat(new Date(), 'DD/MM/YY hh:mm A') }}
		</div>
		<div
			class="text-center d-none d-print-block text-medium-emphasis"
			style="position: fixed; bottom: 0; right: 0; font-size: 11px"
			v-if="profile"
		>
			{{ profile?.fullName }}
		</div>
		<div class="d-flex flex-row align-center text-caption font-weight-bold">
			NO: {{ item.code }}
		</div>
		<div class="text-caption">ដោយ៖ {{ item.createdByProfile.fullName }}</div>
		<div class="text-caption">កាលបរិច្ឆេទ៖ {{ useDateFormat(item.createdAt, 'DD/MM/YYYY hh:mm') }}</div>
		<!--</editor-fold>-->
		<h5 class="text-capitalize text-center py-2">
			ប័ណ្ណទិញចូលត្បូង
		</h5>
		<table class="w-100 rounded">
			<thead>
			<tr class="text-center">
				<th>{{ $t('index') }}</th>
				<th>{{ $t('stock') + $t('item') }}</th>
				<th>{{ $t('weight') }}(ct)</th>
				<th>{{ $t('quantity') }}(p)</th>
				<th>{{ $t('totalPrice') }}($)</th>
			</tr>
			</thead>
			<tbody>
			<template v-if="item.details && item.details.length >0">
				<tr
					v-for="(item, index) in item.details"
				>
					<td>{{ index + 1 }}.</td>
					<td>
						<InventoryCardItem :item/>
					</td>
					<td>{{ formatNum(item.weight, 'standard', 2) }}ct</td>
					<td>{{ formatNum(item.quantity) }}p</td>
					<td class="font-weight-bold">{{ formatCurrency(item.totalPrice, 'standard', 2) }}</td>
				</tr>
			</template>
			</tbody>
			<tfoot>
			<tr class="font-weight-bold">
				<td colspan="2">សរុប</td>
				<td>{{ formatNum(sumKeys(item.details, ['weight']), 'standard', 2) }}ct</td>
				<td>{{ formatNum(sumKeys(item.details, ['quantity'])) }}p</td>
				<td>{{ formatCurrency(sumKeys(item.details, ['totalPrice']), 'standard', 2) }}</td>
			</tr>
			</tfoot>
		</table>
	</div>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<v-card
		>
			<template #title>
				<span class="text-body-1 mx-2">លុបបណ្ណនាំចូលពិតមែន?</span>
			</template>
			<template #prepend>
				<v-avatar
					icon="mdi-delete-alert-outline"
					color="error"
				/>
			</template>
			<template v-slot:actions>

				<v-btn @click="dialog = false">
					cancel
				</v-btn>
				<v-spacer></v-spacer>

				<v-btn
					variant="flat"
					:loading="loading"
					@click="cancelImport"
				>
					ok
				</v-btn>
			</template>
		</v-card>

	</v-dialog>
</template>

<style scoped>
table, th {
	font-size: 14px;
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;

	}
}

td {
	text-align: center;
	font-size: 14px;
	border-bottom: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;
	}
}

.font-10 {
	@print{
		font-size: 10px;
	}
}

thead {
	@media print {
		page-break-inside: unset;

	}
}

th, td {
	padding-left: 3px;
	padding-top: 3px;
	padding-bottom: 3px;
}

tr {
	@media print {
		page-break-inside: avoid;
	}
}

#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style>