<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const prop = withDefaults(defineProps<{
	item: any;
	isPrint?: boolean;
}>(), {
	isPrint: false
});

const emit = defineEmits<{
	(e: 'close'): void;
}>()

const sampleData = ref<any>({
	entryNumber: 'pos221314',
	ref: '123412',
	group: 'SAMNANG',
	customerName: 'ហាងពេជ្រចិន្តា',
	orderBy: 'Office Leakhena',
	jewelryCode: 'RDBA3809B2-SMN',
	deadline: new Date(2025, 0, 5),
	manufacturingNumber: 'RDBA3809B2-SMN-001',
	size: '1T70',
	grade: 'B2',
	materialCode: 'K',
	netLevel: 60,
	description: 'មានគំរូ RDBA3773-SMN យកមកកែរជាខ្សែដៃ មុខយក14គ្រាប់',
	photos: ['https://i.pinimg.com/736x/c2/6b/f3/c26bf3ee1cf5ba00f44de074c3ff30eb.jpg', 'https://i.pinimg.com/736x/47/39/50/473950a994ac1d7686ce09ac2c1c926e.jpg', 'https://i.pinimg.com/736x/52/c2/48/52c248543802e460422c2f68395a64be.jpg']
});
const categories = await useEntryCategory().list();
const categoriesUsage = computed(() => categories.value && categories.value.length > 0 ? categories.value.filter((category: any) => category.isPrint) : []);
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
			<div>{{ item }}</div>
			<v-sheet
				v-if="status == 'pending'"
				class="border-dashed border-indigo pa-1 overflow-y-auto"
				border
				rounded
				width="700"
				height="700"
			>
				<UtilLoading/>
			</v-sheet>
			<v-sheet
				class="border-dashed border-indigo pa-1 overflow-y-auto"
				border
				rounded
				width="700"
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
								<div class="font-weight-bold text-caption">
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
											:src="useImageUrl(img, 300, 300)"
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
						<tr>
							<th width="25%">
								<div class="d-flex justify-center align-center text-center flex-row-reverse ga-2">រចនា
									<input
										readonly
										type="checkbox"
									></div>
							</th>
							<th width="25%">
								<div class="d-flex flex-row-reverse justify-center align-center text-center ga-2">ជ័រ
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
					</table>
					<table
						width="100%"
						class="mt-1"
					>
						<tr>
							<th>ប្រភេទការងារ</th>
							<th>ជាង</th>
							<th>ទម្ងន់</th>
							<th>បន្ថែម</th>
							<th>ត្រលប់</th>
							<th>កំំទេច</th>
							<th>បាត់</th>
						</tr>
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

<style scoped>
table, th, td {
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 12px;
		
	}
}

div {
	@media print {
		font-size: 12px;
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