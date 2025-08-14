<script
	setup
	lang="ts"
>

import {useDateFormat, useTimeAgo} from "@vueuse/core";

const prop = defineProps<{
	items: any;
}>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void;
	(e: 'loading', loading: boolean): void;
}>();
const map = useState<any>('CurrentStatusStage', () => {
	return {}
});
const profile = useState<any>('authProfile', () => {
	return {}
});
const onPrint = () => {
	printElement('unfinishedPrint');
}
const filteredItems = computed(() => {
	let list: any[] = [];
	list = prop.items;
	list = list.sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime());
	return list
})
</script>

<template>
	<v-card
		min-width="600"
		max-width="800"
		elevation="0"
	>
		<v-sheet
			class="pa-2 ma-2 border-dashed overflow-y-auto"
			height="800"
			rounded
		>
			<div
				id="unfinishedPrint"
				class="override-print-font-size"
			>
				<!--<editor-fold desc="Fixed Position">-->
				<div
					class="d-none d-print-block text-medium-emphasis"
					style="position: fixed; bottom: 0; left: 0;  font-size: 11px"
				>
					<v-icon
						size="small"
						icon="mdi-printer"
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
				<!--</editor-fold>-->
				<div class="text-body-2">
					<!--<editor-fold desc="Header">-->
					<!--</editor-fold>-->
					<!--					<div class="d-flex flex-row">-->
					<!--						<div></div>-->
					<!--					</div>-->
					<h3 class="text-capitalize text-center">
						<v-sheet>
							<div v-if="items[0].createdByProfile">{{
									items[0].createdByProfile.firstname
								}} {{
									items[0].createdByProfile.lastname
								}}
							</div>
						</v-sheet>
					</h3>
					<!--<editor-fold desc="Detail">-->
					<div class="mt-2">
						<table class="w-100">
							<thead>
							<tr>
								<th>Nº</th>
								<th>រូបភាព</th>
								<th>ពត៏មានគ្រឿង</th>
								<th>អតិថិជន</th>
								<th>ទម្ងន់</th>
								<th>ដំណើរការបច្ចុប្បន្ន</th>
								<th>កំណែប្រែចុងក្រោយ</th>
							</tr>
							</thead>
							<tbody>
							<template v-for="(item, index) in filteredItems">
								<tr id="break_page">
									<td
										width="20"
										class="text-center pa-1"
									>{{ index + 1 }}
									</td>
									<td
										align="start"
										width="65"
									>
										<v-img
											v-if="item.avatarUrl"
											:width="50"
											:height="30"
											:src="useImageUrl(item.avatarUrl, 200, 0)"
										/>
										<v-sheet
											height="45"
											v-else
										>
										
										</v-sheet>
									</td>
									<td>
										<div class="d-flex flex-row justify-center">
											
											<div class="flex-fill d-flex flex-column align-start justify-start">
												<!--												<div>-->
												<!--													<span>ប្រភេទ៖</span>-->
												<!--													<b>{{ item.isManufacturing ? 'ផលិត' : 'ជួសជុល' }}</b>-->
												<!--												-->
												<!--												</div>-->
												<strong>{{ item.jewelryCode }}</strong>
												<div>
													<div>លេខបញ្ជី៖{{ item.orderNumber }}</div>
													<span v-if="item.grade || item.size"> ,កម្រិត៖ </span>
													<span v-if="item.grade">{{ item.grade }}</span>
													<span v-if="item.size">-{{
															item.size
														}}</span>
												</div>
											</div>
										</div>
									
									</td>
									<td>
										<LogicCustomer
											:id="item?.customerId"
											#="{ group, customerName }"
										>
											<span>{{ group }}-{{ customerName }}</span>
										</LogicCustomer>
										<div
											v-if="item.deadline"
										
										>{{ $t('deadline') }}:
											<span
												:class="[
														useUtil().calculateDuration(new Date(), new Date(item.deadline)).days <= 0 ?
															'text-decoration-underline' : ''
												]"
											>
												{{ useDateFormat(new Date(item.deadline), 'DD/MM/YYYY').value }}
											</span>
										</div>
									</td>
									<td
										align="center"
										class="text-center"
									>
										<div>{{ item.updatedWeight || item.weight }}</div>
										<strong>{{ item.materialCode }}-{{ item.netLevel }}% </strong>
									</td>
									<td align="center">
										<div>{{ $t(item.stage) }}</div>
										<div :class="`text-${map[item.stageStatus]?.color}`">{{
												$t(map[item.stageStatus]?.title)
											}}
										</div>
									</td>
									<td>
										<span>{{ useTimeAgo(item.updatedAt).value }}</span><br/>
										<span v-if="item.updatedByProfile">{{ item.updatedByProfile.firstname }} {{
												item.updatedByProfile.lastname
											}}</span>
									</td>
								</tr>
								<!--<editor-fold desc="Stone Detail">-->
								<!--</editor-fold>-->
							</template>
							</tbody>
						</table>
					</div>
					<!--</editor-fold>-->
					<!--<editor-fold desc="Print section">-->
					<!--</editor-fold>-->
				
				
				</div>
			</div>
		</v-sheet>
		<v-divider/>
		<v-card-actions>
			<v-btn
				icon="mdi-printer"
				@click="onPrint"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>
.override-print-font-size {
	font-size: 13px;
	@media print {
		font-size: 9px;
		
	}
}

table, th, td {
	border: 1px solid grey;
	border-collapse: collapse;
	font-size: 13px;
	@media print {
		font-size: 9px;
	}
}

th,
td {
	padding-left: 1px;
	padding-top: 1px;
	padding-bottom: 1px;
}


#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style>