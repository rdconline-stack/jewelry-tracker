<script
	setup
	lang="ts"
>
interface SaleItem {
	group: string;
	totalPayment: number;
	totalCount: number;
}

const {back} = useRouter()
const loading = ref(false);
const items = ref<any[]>([]);
const groups = ref<any[]>([]);
const selectedGroup = ref()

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
	</v-toolbar>
	<div class="d-flex flex-row justify-center">
		<UtilLoading
			color="success"
			v-if="loading"
		/>
		<div v-else>
			<v-sheet
				class="mx-auto"
				elevation="8"
				max-width="1600"
			>
				<v-slide-group
					v-model="selectedGroup"
					class="pa-1"
					selected-class="bg-success"
					show-arrows
				>
					<v-slide-group-item
						v-for="g in groups"
						:key="g.group"
						v-slot="{ isSelected, toggle, selectedClass }"
					>
						<v-card
							:class="['ma-1 pa-2 text-body-1', selectedClass]"
							color="grey-lighten-1"
							width="220"
							@click="toggle"
						>
							<div class="font-weight-bold">{{ g.group }}</div>
							<div class="d-flex flex-row justify-space-between">
								<span>{{ $t('total') }}:</span>
								<b>{{ formatCurrency(g?.totalPayment) }}</b>
							</div>
							<div class="d-flex fill-height align-center justify-center">
								<v-scale-transition>
								</v-scale-transition>
							</div>
						</v-card>
					</v-slide-group-item>
				</v-slide-group>
			</v-sheet>
			{{ items[0] }}
		</div>
	</div>
</template>

<style scoped>

</style>