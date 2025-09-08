<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const prop = withDefaults(defineProps<{
	item: any;
	isPrint?: boolean;
	onlyPaper?: boolean
}>(), {
	isPrint: false,
	onlyPaper: false,
});

const emit = defineEmits<{
	(e: 'close'): void;
}>()


const categories = await useEntryCategory().list();
const categoriesUsage = computed(() => categories && categories.length > 0 ? categories.filter((category: any) => category.isPrint) : []);
const {data: detail, status} = useAsyncData(`getBy${prop.item.id}`, async () =>
	await useJewelry().getDetailById({
		jewelry_id: prop.item.id,
		code: prop.item.jewelryCode,
	})
)
const print = () => {
	printElement('paperOrder')
}
</script>

<template>
	<UtilDialogCard
		icon="file-star-four-points"
		:title="$t('paperOrder')"
		@close="emit('close')"
	>
		<template #default>
			<v-sheet
				v-if="status == 'pending'"
				class="border-dashed border-indigo pa-1 overflow-y-auto d-flex flex-column align-center justify-center"
				border
				rounded
				width="730"
				height="700"
			>
				<UtilLoading/>
			</v-sheet>
			<v-sheet
				class="border-dashed border-indigo pa-3 overflow-y-auto"
				border
				rounded
				width="730"
				height="700"
				v-if="status == 'success'"
			>
				<div
					id="paperOrder"
					class="text-body-2"
				>
					<div class="d-flex flex-row justify-space-between">
						<div class="d-flex flex-column align-start">
							<div>NO: <b class="text-uppercase">{{ detail.orderNumber }}</b></div>
							<div>REF:
								<span class="text-uppercase">{{ detail.referenceOrder }}</span>
							</div>
							<div>អតិថិជន:
								<b>{{ detail.customer.group }}</b>
								<span class="text-uppercase">-{{ detail.customer.name }}</span>
							</div>
							<div>អ្នកកម្ម៉ង់:
								<b>{{ detail.createdByProfile.fullName }}</b>
							</div>
						</div>
						<h3>
							បង្កាន់ដៃកម៉្មង់
						</h3>
						<div class="d-flex flex-column align-end">
							<div>ID រចនា៖ <b>{{ detail.designCode }}</b></div>
							<div>ថ្ងៃយក៖ <b>{{ useDateFormat(detail.deadline, 'DD/MM/YYYY').value }}</b></div>
						
						</div>
					</div>
					<v-sheet
						border
						rounded
						class="mt-2"
					>
						<v-row
							dense
							no-gutters
							class="pa-2"
						>
							<v-col cols="4">
								<div>{{ detail.code }}</div>
								<div>ទំហំ៖<b>{{ detail.size }}</b></div>
								<div>កម្រិត៖<b>{{ detail.grade }}</b></div>
								<div>ទឹក៖
									<UtilMaterialView
										:variant="'flat'"
										:code="detail.materialCode"
										:level="detail.netLevel"
									/>
								</div>
								<div class="font-weight-bold">
									{{ detail.description }}
								</div>
							</v-col>
							<v-col
								cols="8"
								class="pa-1"
							>
								<div class="d-flex flex-row ga-1 flex-wrap">
									<template v-for="img in detail.samplePhotos">
										<img
											:src="useImageUrl(img, 450, 450)"
											:width="180"
											:height="150"
										/>
									</template>
								</div>
							
							</v-col>
						</v-row>
					
					</v-sheet>
					<table
						width="100%"
						class="mt-1"
					>
						<thead>
						<tr>
							<th width="25%">
								<div class="d-flex justify-center align-center text-center flex-row-reverse ga-2">
									រចនា
									<input
										readonly
										type="checkbox"
									></div>
							</th>
							<th width="25%">
								<div class="d-flex flex-row-reverse justify-center align-center text-center ga-2">
									ជ័រ
									<input
										readonly
										type="checkbox"
									></div>
							</th>
							<th width="25%">
								<div class="d-flex flex-row-reverse justify-center align-center text-center ga-2">
									តម្លើងជ័រ
									<input
										readonly
										type="checkbox"
									></div>
							</th>
							<th width="25%">
								<div class="d-flex flex-row-reverse justify-center align-center text-center ga-2">
									ចាក់ពុម្ភ
									<input
										readonly
										type="checkbox"
									></div>
							</th>
						</tr>
						</thead>
						<tbody>
						<tr>
							<td height="45">
								<div class="d-flex flex-column justify-end">
									<v-sheet
										height="20"
										class="bg-transparent"
									></v-sheet>
									<div class="d-flex flex-row align-center">
										<v-icon
											size="small"
											icon="mdi-calendar"
										/>
										៖
									</div>
								</div>
							</td>
							<td height="45">
								<div class="d-flex flex-column justify-end">
									<v-sheet
										height="20"
										class="bg-transparent"
									></v-sheet>
									<div class="d-flex flex-row align-center">
										<v-icon
											size="small"
											icon="mdi-calendar"
										/>
										៖
									</div>
								</div>
							</td>
							<td height="45">
								<div class="d-flex flex-column justify-end">
									<v-sheet
										height="20"
										class="bg-transparent"
									></v-sheet>
									<div class="d-flex flex-row align-center">
										<v-icon
											size="small"
											icon="mdi-calendar"
										/>
										៖
									</div>
								</div>
							</td>
							<td height="45">
								<div class="d-flex flex-column justify-end">
									<v-sheet
										height="20"
										class="bg-transparent"
									></v-sheet>
									<div>ទម្ងន់៖</div>
								</div>
							</td>
						</tr>
						</tbody>
					</table>
					<table
						width="100%"
						class="mt-1"
					>
						<thead>
						<tr>
							<th>ប្រភេទការងារ</th>
							<th>ជាង</th>
							<th>ទម្ងន់</th>
							<th>បន្ថែម</th>
							<th>ត្រលប់</th>
							<th>កំំទេច</th>
							<th>បាត់</th>
						</tr>
						</thead>
						<tbody>
						<template v-for="category in categoriesUsage">
							<tr v-if="category.sortOrder < 6">
								<td
									width="30%"
									class="pa-1"
								><input type="checkbox"> {{ category.title }}
								</td>
								<td width="12%"></td>
								<td width="12%"></td>
								<td width="12%"></td>
								<td width="12%"></td>
								<td></td>
								<td></td>
							</tr>
						</template>
						</tbody>
						<tfoot>
						<tr>
							<td
								class="pa-1 font-weight-bold"
								colspan="3"
							>សរុប
							</td>
							<td></td>
							<td></td>
							<td></td>
						</tr>
						</tfoot>
					</table>
				</div>
			</v-sheet>
		</template>
		<template #submit>
			<dev-only>
				<v-btn
					v-if="isPrint"
					variant="flat"
					color="primary"
					class="px-2"
					text="print"
					append-icon="mdi-printer"
					@click="print"
				/>
			</dev-only>
		</template>
	</UtilDialogCard>
</template>

<style
	lang="scss"
	scoped
>
div {
	@media print {
		font-size: 10px;
		
	}
}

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