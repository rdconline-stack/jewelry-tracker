<script setup lang="ts">

import { useDateFormat, useTimeAgo } from "@vueuse/core";

const prop = defineProps<{
	items: any;
}>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void;
	(e: 'loading', loading: boolean): void;
}>();
const onPrint = () => {
	printElement('unfinishedPrint');
}
onMounted(() => {

})
</script>

<template>
	<v-card min-width="750" elevation="0">
		<v-sheet class="pa-2 ma-2 border-dashed overflow-y-auto" height="500" rounded border>
			<div id="unfinishedPrint">
				<div class="text-caption">
					<!--<editor-fold desc="Header">-->
					<!--</editor-fold>-->

					<h3 class="text-capitalize text-center">
					</h3>
					<!--<editor-fold desc="Detail">-->
					<div class="mt-2">
						<table class="w-100">
							<tr>
								<th>Nº</th>
								<th>រូបភាព (x{{ items?.length }})</th>
								<th>ពត៏មានគ្រឿង</th>
								<th>អ្នកកម្មង់</th>
								<th>ដំណើរការបច្ចុប្បន្ន</th>
								<th>កំណែប្រែចុងក្រោយ</th>
							</tr>
							<template v-for="(item, index) in (items || [])">

								<tr>
									<td width="20" class="text-center pa-1">{{ index + 1 }}
									</td>
									<td class="text-center">
										<v-img v-if="item.avatarUrl" :width="120" :height="90"
											:src="useImageUrl(item.avatarUrl, 300, 0)" />
										<v-sheet height="90" v-else>

										</v-sheet>
									</td>
									<td>
										<div class="d-flex flex-row justify-center">

											<div class="flex-fill d-flex flex-column align-start justify-start">
												<div>
													<span>ប្រភេទ៖</span>
													<b>{{ item.isManufacturing ? 'ផលិត' : 'ជួសជុល' }}</b>
													<b v-if="item.deadline" :class="[
														useUtil().calculateDuration(new Date(), new Date(item.deadline)).days <= 0 ?
															'text-decoration-underline' : ''
													]">-{{ $t('deadline') }}: {{
														useDateFormat(new Date(item.deadline), 'DD/MM/YYYY').value
													}}</b>
												</div>
												<div>
													<span>អតិថិជន៖</span>
													<LogicCustomer :id="item?.customerId" #="{ group, customerName }">
														<b>{{ group }}-{{ customerName }}</b>
													</LogicCustomer>
												</div>
												<div><span>កូដ៖</span> <b>{{ item.jewelryCode }}</b></div>
												<div>
													<span>ទឹក៖</span> <b>{{ item.materialCode }}-{{
														item.netLevel
													}}% </b>
													<span v-if="item.grade || item.size"> ,កម្រិត៖ </span><b
														v-if="item.grade">{{ item.grade }}</b><b v-if="item.size">-{{
															item.size }}</b>
												</div>
												<div>
													<span>ទម្ងន់៖ <b class="text-body-1">{{ item.updatedWeight || item.weight
															}}</b>&nbsp;&nbsp;&nbsp;&nbsp;</span>
													<!--                                                <span >សល់៖ </span><b class="text-body-1">{{ item.weightSpare }}</b>-->
												</div>
											</div>
										</div>

									</td>
									<td height="10">
										<span v-if="item.createdByProfile">{{ item.createdByProfile.firstname }} {{
											item.createdByProfile.lastname }}</span>
									</td>
									<td align="center">
										<div>{{ $t(item.stage) }}</div>
										<JewelryStageCurrent :value="item.stageStatus" />
									</td>
									<td>
										<span>{{ useTimeAgo(item.updatedAt).value }}</span><br />
										<span v-if="item.updatedByProfile">{{ item.updatedByProfile.firstname }} {{
											item.updatedByProfile.lastname }}</span>
									</td>
								</tr>
								<!--<editor-fold desc="Stone Detail">-->
								<!--</editor-fold>-->
							</template>
						</table>
					</div>
					<!--</editor-fold>-->
					<!--<editor-fold desc="Print section">-->
					<!--</editor-fold>-->


				</div>
			</div>
		</v-sheet>
		<v-card-actions>
			<v-btn icon="mdi-printer" @click="onPrint"></v-btn>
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
		font-size: 10px;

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
		page-break-inside: avoid;
	}
}

#break_page {
	@media print {
		page-break-inside: avoid;
	}
}
</style>