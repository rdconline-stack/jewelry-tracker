<script
	setup
	lang="ts"
>

const prop = defineProps<{
	filter: any,
	limit: number
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>();
const {
	data: items,
	status,
} = await useLazyAsyncData('entry-detail-loss', () => useReport().entryDetail({...prop.filter, limit: prop.limit}))

const print = () => {
	printElement('paperEntryLossDetail')
}
</script>

<template>
	<v-card
		min-width="500"
		max-width="900"
	>
		<v-card-text class="pa-1">
			<v-sheet
				min-height="700"
				class="overflow-y-auto"
				min-width="800"
				max-height="800"
			
			>
				<div
					v-if="status=='pending'"
					class="text-center"
				>Loading data!
				</div>
				<div
					v-if="status=='success'"
					id="paperEntryLossDetail"
				>
					<div class="text-caption">
						
						<!--<editor-fold desc="Detail">-->
						<div class="mt-2">
							<table class="w-100">
								<tr>
									<th>Nº</th>
									<th>ពត៏មានគ្រឿង</th>
									<th>ទម្ងន់ផ្តល់
										<v-icon
											size="x-small"
											icon="mdi-arrow-top-right"
										/>
									</th>
									<th>ទទួលបាន
										<v-icon
											size="x-small"
											icon="mdi-arrow-bottom-left"
										/>
									</th>
								</tr>
								<template v-for="item in items.records">
									<tr>
										<td
											class="text-center"
											width="30"
										>{{ item.index }}
										</td>
										<td>
											<b>{{ item.jewelryCode }}</b>
											<div class="text-caption">
												{{ item.entryNumber }}
												<v-chip
													size="x-small"
													class="font-weight-bold"
												>{{ item.materialCode }}-{{ item.netLevel }}%
												</v-chip>
											</div>
										</td>
										<td>{{ item.weightJeweller }}</td>
										<td>{{ item.weightUpdate }}</td>
									</tr>
								</template>
							</table>
						</div>
						<!--</editor-fold>-->
						<!--<editor-fold desc="Print section">-->
					
					</div>
				</div>
			</v-sheet>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close')"/>
			<v-spacer></v-spacer>
			<UtilBtnSubmit
				append-icon="mdi-printer"
				text="print"
				@submit="print"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>
table, th, td {
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;
		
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