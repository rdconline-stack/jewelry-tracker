<script
	setup
	lang="ts"
>
import {PaymentGroupExport} from "#components";

interface SaleItem {
	group: string;
	totalPayment: number;
	totalCount: number;
}

const {back} = useRouter()
const loading = ref(false);
const items = ref<any[]>([]);
const groups = ref<any[]>([]);
const selectedGroup = ref('total');
const invoiceValue = ref(null)

const fetchData = async () => {
	loading.value = true;
	try {
		const data = await useSale().groupUnpaid({}) as SaleItem[];
		if (data) items.value = data;
		const groupsExist = [...new Set(Array.from(<any[]>data ?? []).map(item => item.group))]
		const filteredByGroup = (group: string) => {
			return Array.from(items.value).filter(item => item.group === group)
		}
		groupsExist.forEach(g => {
			const filtered = filteredByGroup(g);
			groups.value.push({
				group: g,
				totalPayment: sumKeys(filtered, ['totalPayment']),
				totalPendingPayment: sumKeys(filtered, ['totalPendingPayment']),
				totalRemainPayment: sumKeys(filtered, ['remainPayment']),
				totalInvoiceCount: sumKeys(filtered, ['count']),
				totalBankPayment: sumKeys(filtered, ['bankPayment']),
				totalCashPayment: sumKeys(filtered, ['cashPayment']),
			})
		})

		groups.value = Array.from(groups.value).sort((a, b) => b.totalPayment - a.totalPayment)
	} catch (error) {
		console.error('Error fetching data:', error);
	} finally {
		loading.value = false;
	}
}
const itemsComputed = computed(() => {
	let filtered = Array.from(items.value).sort((a, b) => (b.remainPayment) - a.remainPayment)
	if (selectedGroup.value !== 'total') filtered = Array.from(filtered).filter(item => item.group === selectedGroup.value)
	return filtered
});
const dialog = ref(false);
const component = shallowRef();
const bind = shallowRef({
	event: {},
	prop: {}
})
const exportData = () => {
	component.value = PaymentGroupExport;
	bind.value = {
		prop: {
			items: itemsComputed.value,
			selectedGroup: selectedGroup.value,
		},
		event: {
			close: () => {
				dialog.value = false;
			}
		}
	}
	dialog.value = true;
}
onMounted(() => {
	fetchData()
})
</script>

<template>
	<v-toolbar>
		<template #prepend>
			<v-btn
				variant="tonal"
				class="font-weight-bold"
				rounded
				text="back"
				prepend-icon="mdi-arrow-left-circle"
				@click="back"
			></v-btn>
			<div class="pl-2">{{ $t('group') + $t('sale') + $t('unpaid') }}</div>
		</template>
		<template #append>
		</template>
	</v-toolbar>
	<UtilLoading
		color="success"
		v-if="loading"
	/>
	<div
		v-else
	>
		<v-slide-group
			selected-class="bg-green-lighten-4"
			class="pa-1"
			show-arrows
			mandatory
			v-model="selectedGroup"
		>
			<v-slide-group-item
				v-slot="{ isSelected, toggle, selectedClass }"
				value='total'
			>
				<v-card
					width="230"
					:class="['ma-1 pa-2 text-body-1 d-flex flex-column ga-1', selectedClass]"
					:border="!selectedClass"
					@click="toggle"
				>
					<div class="font-weight-bold">{{ $t('total') }}</div>
					<div class="d-flex flex-row justify-space-between align-center">
						<span>{{ $t('total') }}:</span>
						<span class="text-h5 font-weight-bold">{{ formatCurrency(sumKeys(groups, ['totalPayment']))
							}}</span>
					</div>
					<div class="d-flex flex-row justify-space-between">
						<span>{{ $t('invoiceCount') }}:</span>
						<b class="text-primary">{{ formatNum(sumKeys(groups, ['totalInvoiceCount'])) }}</b>
					</div>
					<div class="d-flex flex-row justify-space-between">
						<span>{{ $t('pendingPayment') }}:</span>
						<span class="text-primary">{{ formatCurrency(sumKeys(groups, ['totalPendingPayment']))
							}}</span>
					</div>
					<div class="d-flex flex-row justify-space-between">
						<span>{{ $t('debit') + $t('exactly') }}:</span>
						<b class="text-accent">{{
								formatCurrency(sumKeys(groups, ['totalRemainPayment']) - sumKeys(groups, ['totalPendingPayment']))
							}}</b>
					</div>
				</v-card>
			</v-slide-group-item>
			<v-slide-group-item
				v-for="g in groups"
				:key="g.group"
				:value="g.group"
				v-slot="{ isSelected, toggle, selectedClass }"
			>
				<v-card
					width="230"
					:class="['ma-1 pa-2 text-body-1 d-flex flex-column ga-1', selectedClass]"
					:border="!selectedClass"
					@click="toggle"
				>
					<div>{{ g.group }}</div>
					<div class="d-flex flex-row justify-space-between align-center">
						<span>{{ $t('total') }}:</span>
						<span class="text-h6">{{ formatCurrency(g?.totalPayment) }}</span>
					</div>
					<div class="d-flex flex-row justify-space-between">
						<span>{{ $t('invoiceCount') }}:</span>
						<b class="text-primary">{{ g?.totalInvoiceCount }}</b>
					</div>
					<div class="d-flex flex-row justify-space-between align-center">
						<span>{{ $t('pendingPayment') }}:</span>

						<v-spacer/>
						<v-chip
							variant="elevated"
							size="x-small"
							:color="colorPercent(percent(g?.totalPendingPayment, g?.totalRemainPayment))"
							v-if="g.totalPendingPayment > 0 && g?.totalRemainPayment > 0"
						>{{
								formatNum(percent(g?.totalPendingPayment, g?.totalRemainPayment), 'standard', 2)
							}}%
						</v-chip>
						<span class="text-primary">{{ formatCurrency(g?.totalPendingPayment)
							}}</span>
					</div>
					<div class="d-flex flex-row justify-space-between">
						<span>{{ $t('debit') + $t('exactly') }}:</span>
						<span class="text-accent">{{
								formatCurrency(g?.totalRemainPayment - g?.totalPendingPayment)
							}}</span>
					</div>
				</v-card>
			</v-slide-group-item>
		</v-slide-group>
		<v-sheet
			:height="$vuetify.display.height - 275"
			class="d-flex flex-row flex-wrap align-content-start w-100 overflow-y-auto pa-2 ga-2 bg-indigo-lighten-5"
		>
			<template v-for="c in itemsComputed">
				<PaymentCardCustomer
					v-model="invoiceValue"
					:item="c"
				/>
			</template>
		</v-sheet>
		<div class="position-fixed right-0 bottom-0 pa-2">
			<v-btn @click="exportData">export</v-btn>
		</div>
	</div>
	<v-dialog
		v-model="dialog"
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>