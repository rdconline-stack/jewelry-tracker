<script
	setup
	lang="ts"
>
import * as XLSX from "xlsx";

const props = defineProps<{
	items: any,
	selectedGroup: string,
}>()
const title = ref('Report Payment Group');
const icon = ref('file-export-outline');
const customerMap = useState<any>('customerMap', () => {
	return {}
});

const filter = ref<any>({
	hasRemain: true
})
const mapItems = computed(() => {
	let filtered: any[] = [];
	filtered = Array.from(props.items).flatMap((customer) =>
		Array.from(customer.invoices).map((invoice: any) => {
			return props.selectedGroup === 'total' ? {
				Date: useDateFormat(invoice?.createdAt, 'DD/MM/YY').value,
				Group: customer.group,
				Name: customerMap.value[customer.customerId].name || undefined,
				Invoice: invoice.invoiceNumber,
				RemainingAmount: Number(invoice.remainPayment) - Number(invoice.pendingPayment),
			} : {
				Date: useDateFormat(invoice?.createdAt, 'DD/MM/YY').value,
				Name: customerMap.value[customer.customerId].name || undefined,
				Invoice: invoice.invoiceNumber,
				RemainingAmount: Number(invoice.remainPayment) - Number(invoice.pendingPayment),
			}
		})
	)
	if (filter.value.hasRemain) filtered = Array.from(filtered)
		.filter((invoice: any) => Math.abs(invoice.RemainingAmount) > 0)

	filtered = Array.from(filtered).map((invoice: any, index: number) => ({
		NO: index + 1,
		...invoice,
	}));
	return filtered;
})
const objLength = computed<number>(() => Object.keys(mapItems.value[0]).map(key => key.length).length)
const headers = computed(() => Object.keys(mapItems.value[0]).map(key => key))
const exportAsExcel = () => {
	const fileName = `group_payment_${props.selectedGroup.toLowerCase()}_${useDateFormat(new Date(), 'DD_MM_YY_hh:mm_A').value}.xlsx`;
	// Create worksheet from data
	const workSheet = XLSX.utils.json_to_sheet(mapItems.value, {origin: 'A3'});
	// Add title in A1
	workSheet['A1'] = {t: 's', v: 'Group Remaining Payment Report'};
	workSheet['A1'].s = {
		font: {bold: true, sz: 18},
		alignment: {horizontal: 'center'}
	};
	workSheet['A2'] = {t: 's', v: props.selectedGroup.toUpperCase()};
	workSheet['A2'].s = {
		font: {bold: true, sz: 18},
		alignment: {horizontal: 'center'}
	};

	// Merge cells A1 to D1 (adjust range based on your columns)
	workSheet['!merges'] = [
		{s: {r: 0, c: 0}, e: {r: 0, c: objLength.value - 1}},
		{s: {r: 1, c: 0}, e: {r: 1, c: objLength.value - 1}}// Merge A1:D1
	];


	// Optional: Set column widths
	workSheet['!cols'] = mapItems.value[0]
		? Object.keys(mapItems.value[0]).map(key => ({wch: key.length + 5}))
		: [];
	const workBook = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(workBook, workSheet, 'Sheet1');
	XLSX.writeFile(workBook, fileName);
}
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		color="primary"
	>
		<div class="d-flex flex-row">
			<div>
				<v-checkbox
					hide-details
					v-model="filter.hasRemain"
				>
					<template #append><span class="text-body-2">បង្ហាញទាំងអស់</span></template>
				</v-checkbox>
			</div>
		</div>
		<v-sheet
			id="paymentRemaining"
			height="600"
			class="overflow-auto"
		>
			<div class="text-center ">Group Remaining Payment Report</div>
			<div class="text-center font-weight-bold text-h6 py-1">{{ selectedGroup }}</div>
			<table width="100%">
				<thead>
				<tr>
					<template v-for="h in headers">
						<th class="text-center">
							{{ h }}
						</th>
					</template>
				</tr>
				</thead>
				<tbody>
				<template v-for="item in mapItems">
					<tr>
						<td
							v-for="h in headers"
							:class=" h == 'RemainingAmount' ? 'text-end' : h=='NO' ? 'text-center': ''"
						>

							{{ h == 'RemainingAmount' ? formatCurrency(item[h]) : item[h] }}
						</td>
					</tr>
				</template>
				</tbody>
				<tfoot>
				<tr>
					<td :colspan="headers.length - 1">
						{{ $t('total') }}
					</td>
					<td class="text-end font-weight-bold text-primary">
						{{ formatCurrency(sumKeys(mapItems, ['RemainingAmount'])) }}
					</td>
				</tr>
				</tfoot>
			</table>
		</v-sheet>

		<template #submit>
			<v-menu location="top center">
				<template #activator="{props}">
					<v-btn
						v-bind="props"
						variant="flat"
						color="primary"
					>export
					</v-btn>
				</template>
				<template #default>
					<v-list class="ma-0 pa-0">
						<v-list-item
							class="text-body-2 text-uppercase"
							@click="exportAsExcel"
						>
							<template #prepend><span>excel</span></template>
							<template #append>
								<v-icon icon="mdi-file"/>
							</template>
						</v-list-item>
						<v-list-item
							class="text-body-2 text-uppercase"
							@click="printElement('paymentRemaining')"
						>
							<template #prepend><span>print</span></template>
							<template #append>
								<v-icon icon="mdi-printer"/>
							</template>
						</v-list-item>
					</v-list>
				</template>

			</v-menu>
		</template>
	</UtilDialogCard>
</template>

<style scoped>
table, th, td {
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;
	}
}

thead, tfoot {
	@media print {
		page-break-inside: unset;
	}
}

th, td {
	padding: 5px;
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