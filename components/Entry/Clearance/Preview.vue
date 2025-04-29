<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
	item?: any;
	items: any[];
}>();

const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>();

const photos = ref([]);
const note = ref();
const dialog = ref(false);

const loading = ref(false);


const isPreview = ref(true);
const totalSelected = computed(() => {
	let quantityJW = 0;
	let weightInit = 0;
	let weightSpare = 0;
	let weightAddedMaterial = 0;
	let weightAddedStone = 0;
	let weightRemainingMaterial = 0;
	let weightRemainingStone = 0;
	let weightRemainingMaterialAudit = 0;
	let weightUpdate = 0;
	let weightLoss = 0;
	quantityJW = prop.items.reduce((acc, next) => acc + next.totalCount, 0)
	weightInit = prop.items.reduce((acc, next) => acc + next.weightInit, 0)
	weightSpare = prop.items.reduce((acc, next) => acc + next.weightSpare, 0)
	weightAddedMaterial = prop.items.reduce((acc, next) => acc + next.weightAddedMaterial, 0)
	weightAddedStone = prop.items.reduce((acc, next) => acc + next.weightAddedStone, 0)
	weightRemainingMaterial = prop.items.reduce((acc, next) => acc + next.weightRemainingMaterial, 0)
	weightRemainingMaterialAudit = prop.items.reduce((acc, next) => acc + next.weightRemainingMaterialAudit, 0)
	weightRemainingStone = prop.items.reduce((acc, next) => acc + next.weightRemainingStone, 0)
	weightUpdate = prop.items.reduce((acc, next) => acc + next.weightUpdate, 0)
	weightLoss = prop.items.reduce((acc, next) => acc + next.weightLoss, 0)
	return {
		quantityJW,
		weightInit,
		weightSpare,
		weightAddedMaterial,
		weightAddedStone,
		weightRemainingMaterial,
		weightRemainingMaterialAudit,
		weightRemainingStone,
		weightUpdate,
		weightLoss
	}
})

const responseId = ref(null)
const print = () => {
	printElement('paperCloses')
};
const onSubmit = async () => {
	loading.value = true;
	const res = await useEntry().createStatement({
		entryIds: prop.items.map(item => item.id),
		photoUrls: photos.value.join(';'),
		note: note.value,
		castId: prop.item ? prop.item.id : null,
	});
	if (res) {
		isPreview.value = false
		responseId.value = res.id
		await refresh();
		dialog.value = false;
	}
	loading.value = false
}

const {
	data: detail,
	refresh
} = useLazyAsyncData('statementById', async () => await useEntry().findStatementById({id: responseId.value}));

</script>

<template>
	<v-card min-height="700">
		<v-card-title
			class="text-body-2 d-flex flex-row ga-2 align-center"
			:class="isPreview ? 'bg-orange-darken-1': 'bg-teal'"
		>
			<template v-if="isPreview">
				<v-icon icon="mdi-card-search-outline"/>
				<span>បញ្ជីត្រៀមបិទ</span>
			</template>
			<template v-else>
				<v-icon icon="mdi-checkbox-multiple-marked"/>
				<span>បញ្ជីត្រៀមបិទ</span>
			</template>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2 overflow-y-auto">
			<div
				id="paperCloses"
				class="text-body-2"
			>
				<div
					class="d-flex flex-row justify-space-between text-body-2"
					v-if="!isPreview && detail"
				>
					<div class="text-caption d-flex flex-column align-start">
						<div>
							<v-icon icon="mdi-printer"/>
							: {{ useDateFormat(new Date(), 'DD/MM/YYYY hh:mm A').value }}
						</div>
						<div>
							កាលបរិច្ឆេទបង្កើត៖
							: {{ useDateFormat(detail?.createdAt, 'DD/MM/YYYY hh:mm A').value }}
						</div>
					</div>
					<div class="text-caption d-flex flex-column align-end">
						<div>{{ detail.statementNumber }}</div>
						<div>
							បង្កើតដោយ៖ <b>{{ detail.createdByProfile?.fullName }} </b>
						</div>
					</div>
				</div>
				<div class="text-center font-weight-bold text-body-2 py-2">បិទបញ្ជីជាង</div>
				<table class="w-100">
					<tr>
						<th
							width="20"
						>
							{{ $t('index') }}.
						</th>
						<th>
							{{ $t('entryNumber') }}
						</th>
						<th>
							{{ $t('category') }}
						</th>
						<th>
							{{ $t('quantity') + $t('jw') }}
						</th>
						<th>
							{{ $t('weightInit') }}
						</th>
						<th>
							{{ $t('weightSpare') }}
						</th>
						<th>
							{{ $t('weight') + $t('add') }}
						</th>
						<th>
							{{ $t('remain') + $t('jeweller') }}
						</th>
						<th>
							{{ $t('debris') + '♻' }}
						</th>
						<th>
							{{ $t('weightUpdate') }}
						</th>
						<th>
							{{ $t('weightLoss') }}
						</th>
					</tr>
					<tr
						v-for="(item, index) in items"
						:key="item.name"
					>
						<td
							width="20"
							class="text-center"
						>{{ index + 1 }}.
						</td>
						<td>
							<div>{{ item.entryNumber }}</div>
							<div class="text-caption font-weight-bold">
								{{ useDateFormat(item.closableUpdatedAt, 'DD/MM/YY').value }}
							</div>
						</td>
						<td>
							<LogicEntryCategory
								:id="item.categoryId"
								#default="{title}"
							>
								<span>{{ title }}</span>
							</LogicEntryCategory>
						</td>
						<td class="text-center">{{ item.totalCount }}</td>
						<td class="font-weight-bold">{{ formatNumber(item.weightInit) }}</td>
						<td class="text-center">{{ formatNumber(item.weightSpare) }}</td>
						<td class="text-center">{{
								formatNumber(item.weightAddedMaterial + item.weightAddedStone)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(item.weightRemainingMaterial + item.weightRemainingStone)
							}}
						</td>
						<td class="text-center">{{ formatNumber(item.weightRemainingMaterialAudit) }}</td>
						<td class="text-end font-weight-bold">{{ formatNumber(item.weightUpdate) }}</td>
						<td class="text-end"><span v-if="item.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{ formatNumber(Math.abs(item.weightLoss)) }}</span>
						</td>
					</tr>
				</table>
				<div class="py-2 font-weight-bold text-body-2">សរុប:</div>
				<table class="w-100">
					<tr>
						
						<th>
							{{ $t('quantity') + $t('jw') }}
						</th>
						<th>
							{{ $t('weightInit') }}
						</th>
						<th>
							{{ $t('weightSpare') }}
						</th>
						<th>
							{{ $t('weight') + $t('add') }}
						</th>
						
						<th>
							{{ $t('remain') + $t('jeweller') }}
						</th>
						<th>
							{{ $t('debris') + '♻' }}
						</th>
						<th>
							{{ $t('weightUpdate') }}
						</th>
						<th>
							{{ $t('weightLoss') }}
						</th>
					</tr>
					<tr>
						<td class="text-center">{{ totalSelected.quantityJW }}</td>
						<td class="text-center font-weight-bold">{{ formatNumber(totalSelected.weightInit) }}</td>
						<td class="text-center">{{ formatNumber(totalSelected.weightSpare) }}</td>
						<td class="text-center">{{
								formatNumber(totalSelected.weightAddedMaterial + totalSelected.weightAddedStone)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(totalSelected.weightRemainingMaterial + totalSelected.weightRemainingStone)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(totalSelected.weightRemainingMaterialAudit)
							}}
						</td>
						<td class="text-center font-weight-bold">{{
								formatNumber(totalSelected.weightUpdate)
							}}
						</td>
						<td class="text-center">
							<span v-if="totalSelected.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{
									formatNumber(Math.abs(totalSelected.weightLoss))
								}}</span>
						</td>
					</tr>
					<tr v-if="detail">
						<td class="text-center">គិតសុទ្ធ(24k)</td>
						<td class="text-center font-weight-bold">{{ formatNumber(detail.weightNetInit) }}</td>
						<td class="text-center">{{ formatNumber(detail.weightNetSpare) }}</td>
						<td class="text-center">{{
								formatNumber(detail.weightNetAddedMaterial)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(detail.weightNetRemainingMaterial)
							}}
						</td>
						<td class="text-center">{{
								formatNumber(detail.weightNetRemainingMaterialAudit)
							}}
						</td>
						<td class="text-center font-weight-bold">{{
								formatNumber(detail.weightNetUpdate)
							}}
						</td>
						<td class="text-center">
							<span v-if="detail.weightLoss < 0">{{ $t('over') }}</span>
							<span class="text-red font-weight-bold">{{
									formatNumber(Math.abs(detail.weightNetLoss))
								}}</span>
						</td>
					</tr>
				</table>
			</div>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', responseId)"/>
			<v-spacer/>
			<UtilBtnSubmit
				v-if="isPreview"
				@submit="dialog = true"
				:text="$t('save')"
			/>
			<UtilBtnSubmit
				v-if="!isPreview"
				@submit="print"
				text="print"
				color="success"
				append-icon="mdi-printer"
			/>
		</v-card-actions>
	</v-card>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<EntryClearanceAskPending
			v-model:photos="photos"
			v-model:note="note"
			@close="dialog = false"
		>
			<template #default>
				<UtilBtnSubmit
					:loading
					@submit="onSubmit"
				/>
			</template>
		</EntryClearanceAskPending>
	</v-dialog>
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

th {
	text-align: center;
}

td {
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