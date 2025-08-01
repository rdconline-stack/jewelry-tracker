<script
	setup
	lang="ts"
>

const prop = defineProps<{
	castDate: any;
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>();
const {data, status} = await useLazyAsyncData('cast_date_info', async () => {
	const [cast, jewelry] = await Promise.all([
		useCast().listCast({
			limit: 200,
			dateFilter: 'cast_date',
			startDate: useDateFormat(prop.castDate, 'YYYY-MM-DD').value,
			endDate: useDateFormat(prop.castDate, 'YYYY-MM-DD').value,
		}),
		useCast().listCastedDaily({
			cast_date: useDateFormat(prop.castDate, 'YYYY-MM-DD').value
		})
	])
	return {
		cast,
		jewelry,
	}
})
const castResponse = computed(() => {
	if (status.value == 'success' && data.value) {
		const {records, summary} = data.value.cast
		return {
			casts: records,
			summary: summary,
		}
	}
	return {}
})

const jewelries = computed(() => {
	if (status.value == 'success' && data.value) {
		const {records, summary} = data.value.jewelry
		return {
			items: records,
			summary: summary,
		}
	}
	return {}
});
const entriesUsage = computed(() => {
	const entryCategories = useState<any[]>('entryCategories', () => {
		return []
	});
	
	return entryCategories.value.filter(item => item.isPrint)
})

const onPrint = () => {
	printElement('castedByDayPrint', true);
}
</script>

<template>
	<v-card
		min-width="800"
		max-height="700"
	>
		<v-divider/>
		<v-sheet
			class="pa-2 overflow-y-auto"
		>
			<div v-if="status== 'pending'">
				<UtilLoading/>
			</div>
			<div v-else-if="status== 'success'">
				<div
					class="text-body-2"
					id="castedByDayPrint"
				>
					<!--					<div class="d-flex flex-row justify-space-between">-->
					<!--						<div class="d-flex flex-column align-start">-->
					<!--							<div>-->
					<!--								<v-icon-->
					<!--									size="small"-->
					<!--									icon="mdi-printer"-->
					<!--								/>-->
					<!--								:-->
					<!--								<span>{{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm A') }}</span>-->
					<!--							</div>-->
					<!--						-->
					<!--						</div>-->
					<!--						<div class="d-flex flex-column align-end"></div>-->
					<!--					</div>-->
					<div class="text-center">គ្រឿងចាក់ប្រចាំថ្ងៃ៖
						<strong>{{ useDateFormat(castDate, 'DD/MM/YYYY').value }}</strong>
					</div>
					<h5 class="py-1">សរុបពុម្ភចាក់រួច៖</h5>
					<table width="100%">
						<thead>
						<tr>
							<th>ចំនួនពុម្ភ</th>
							<th>ចំនួនគ្រឿង</th>
							<th class="text-error">គ្រឿងខូច</th>
							<th>ទម្ងន់ជ័រ</th>
							<th>ទម្ងន់ប្រើប្រាស់</th>
							<th>ទម្ងន់ចាក់រួច</th>
							<th>ទម្ងន់ដើម</th>
							<th>ទម្ងន់គ្រឿងកាត់</th>
							<th>បាត់</th>
							<th>កម្ទេច/ដុំ</th>
						</tr>
						</thead>
						<tbody>
						<tr class="text-center">
							<td>
								{{ jewelries.summary.totalEntryCount }}
							</td>
							<td>{{ jewelries.summary.totalJewelryCount }}</td>
							<td class="text-error">{{ jewelries.summary.totalJewelryBroken }}</td>
							<td>{{ formatNum(jewelries.summary.weightWax) }}</td>
							<td>{{ formatNum(jewelries.summary.weightActual) }}</td>
							<td>{{ formatNum(jewelries.summary.weightResult) }}</td>
							<td>{{ formatNum(jewelries.summary.weightRoot) }}</td>
							<td class="font-weight-bold text-primary">{{
									formatNum(jewelries.summary.weightJewelryCut)
								}}
							</td>
							<td>{{ formatNum(jewelries.summary.castWeightTotalLoss) }}</td>
							<td>{{ jewelries.summary.castWeightDebris }}</td>
						</tr>
						</tbody>
					</table>
					<h5 class="py-1">គ្រឿងតាមពុម្ភ៖</h5>
					<table>
						<thead>
						<tr>
							<th
								rowspan="2"
							>ល.រ
							</th>
							<th rowspan="2">ពត៏មានគ្រឿង</th>
							<th
								rowspan="2"
							>កាត់
							</th>
							<template v-for="category  in entriesUsage">
								<th
									colspan="2"
									class="font-weight-medium"
								>{{ category.title }}
								</th>
							</template>
							<th
								rowspan="2"
								width="70"
							>បញ្ចប់
							</th>
							<th
								rowspan="2"
								width="70"
							>DATE
							</th>
						</tr>
						<tr>
							<template v-for="_  in entriesUsage">
								<th
									class="font-weight-medium"
								>
									ទៅ
								</th>
								
								<th>
									ទទួល
								</th>
							</template>
						</tr>
						
						
						</thead>
						<tbody>
						
						<tr v-for="(item, index) in jewelries.items">
							<td class="text-center">{{ index + 1 }}</td>
							<td>
								<div class="d-flex flex-column">
									<pre>{{ item.jewelryCode }}</pre>
									<LogicCustomer
										:id="item.customerId"
										#default="{
										group, customerName
									}"
									>
										<div><b>{{ group }}</b>- <span>{{ customerName }}</span></div>
									</LogicCustomer>
									<div>{{ item.materialCode }}-{{ item.netLevel }}%</div>
								</div>
							</td>
							<td class="text-center">{{ formatNum(item.weightResult) }}</td>
							<template v-for="category  in entriesUsage">
								<td
									
									class="font-weight-medium"
								>
									<v-sheet width="50"/>
								</td>
								
								<td>
									<v-sheet width="50"/>
								
								</td>
							</template>
							<td></td>
							<td></td>
						</tr>
						</tbody>
					</table>
					<h5>សរុប៖</h5>
					<table width="100%">
						<thead>
						<th></th>
						</thead>
					</table>
				</div>
			</div>
		</v-sheet>
		<v-divider/>
		<v-card-actions>
			<v-btn
				text="close"
				@click="emit('close')"
			/>
			<v-spacer/>
			<v-btn
				variant="flat"
				text="print"
				append-icon="mdi-printer"
				@click="onPrint"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>
table,
th,
td {
	border: 1px solid grey;
	border-collapse: collapse;
	
	@media print {
		font-size: 11px;
		
	}
}

th,
td {
	padding-left: 3px;
	padding-top: 3px;
	padding-bottom: 3px;
}

tr {
	@media print {
		page-break-before: auto;
	}
}

</style>