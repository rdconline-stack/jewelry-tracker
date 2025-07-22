<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const prop = withDefaults(defineProps<{
	item?: any;
	isByCast?: boolean;
}>(), {
	isByCast: false
});

const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>();

const items = defineModel<any[]>('items', {
	default: [],
	required: true
})
const photos = ref([]);
const note = ref();
const dialog = ref(false);

const loading = ref(false);


const isPreview = ref(true);

const responseId = ref(null)
const onSubmit = async () => {
	loading.value = true;
	const res = await useEntry().createStatement({
		entryIds: items.value.map(item => item.id),
		photoUrls: photos.value.join(';'),
		note: note.value,
		castId: prop.item ? prop.item.id : null,
		castEntryNumber: prop.item ? prop.item.entryNumber : null,
		castRemark: prop.item ? prop.item.remark : null,
	});
	if (res) {
		isPreview.value = false
		responseId.value = res.id
		dialog.value = false;
	}
	loading.value = false
}

const headers = computed<any[]>(() => {
	const defaultHeaders = [
		{
			title: $t('index'),
			key: 'index',
			width: 20,
			sortable: false,
		},
		{
			title: $t('cast'),
			key: 'cast',
			sortable: false,
			width: 120,
		},
		{
			title: $t('entry') + $t('jeweller'),
			key: 'entry',
			sortable: false,
			width: 120,
		},
		{
			title: $t('quantity') + $t('jw'),
			key: 'quantity',
			sortable: false,
			align: 'center',
			fixed: true,
			width: 110,
		},
		{
			title: $t('init'),
			key: 'weightInit',
			sortable: false,
			align: 'start',
			width: 100,
		},
		{
			title: $t('add'),
			key: 'weightAddedMaterial',
			sortable: false,
			width: 80,
			align: 'end',
		},
		{
			title: $t('spare'),
			key: 'weightSpare',
			sortable: false,
			align: 'end',
			width: 80,
		},
		{
			title: $t('return') + '/' + $t('debris'),
			key: 'weightReturn',
			sortable: false,
			align: 'end',
			width: 130,
		}, {
			title: $t('update'),
			key: 'weightUpdate',
			sortable: false,
			align: 'end',
			width: 100,
		},
		{
			title: $t('loss'),
			key: 'weightLoss',
			sortable: false,
			align: 'end',
			width: 100,
			
		},
		{
			title: '',
			key: 'action',
			sortable: false,
			align: 'end'
		}
	];
	const byCastHeaders = [
		{
			title: $t('index'),
			key: 'index',
			width: 20,
			sortable: false,
		},
		
		{
			title: $t('entry') + $t('jeweller'),
			key: 'entry',
			sortable: false,
			width: 120,
		},
		{
			title: $t('quantity') + $t('jw'),
			key: 'quantity',
			sortable: false,
			align: 'center',
			fixed: true,
			width: 110,
		},
		{
			title: $t('init'),
			key: 'weightInit',
			sortable: false,
			align: 'start',
			width: 100,
		},
		{
			title: $t('add'),
			key: 'weightAddedMaterial',
			sortable: false,
			width: 80,
			align: 'end',
		},
		{
			title: $t('spare'),
			key: 'weightSpare',
			sortable: false,
			align: 'end',
			width: 80,
		},
		{
			title: $t('return') + '/' + $t('debris'),
			key: 'weightReturn',
			sortable: false,
			align: 'end',
			width: 130,
		}, {
			title: $t('update'),
			key: 'weightUpdate',
			sortable: false,
			align: 'end',
			width: 100,
		},
		{
			title: $t('loss'),
			key: 'weightLoss',
			sortable: false,
			align: 'end',
			width: 100,
			
		},
	
	];
	if (prop.isByCast) {
		return byCastHeaders;
	} else {
		return defaultHeaders;
	}
})

</script>

<template>
	<UtilDialogCard
		v-if="isPreview"
		icon="card-search-outline"
		title="បញ្ជីត្រៀមបិទកម្ទេច♻"
		@close="emit('close', null)"
	>
		<div
			id="paperCloses"
			class="text-body-2"
		>
			<div class="text-center font-weight-bold text-body-2 py-2">បិទបញ្ជីជាង</div>
			<v-data-table-virtual
				hover
				fixed-header
				class="border ma-1 rounded"
				:headers
				:items
				height="600"
			>
				<template #no-data>
					<UtilEmpty/>
				</template>
				<template #item.index="{index}"><b>{{ index + 1 }}</b>.</template>
				<template #item.cast="{item}">
					<div
						class="d-flex flex-row align-center"
					>
						<div class="font-weight-bold">{{ item.castRemark }}</div>
						<v-chip
							size="x-small"
							v-if="item.castDate"
						>
							<div
								class="font-weight-bold"
							>{{
									useDateFormat(item.castDate, 'DD/MM/YY').value
								}}
							</div>
						</v-chip>
					</div>
					<span>{{ item.castEntryNumber }}</span>
				</template>
				<template #item.entry="{item}">
					<LogicEntryCategory
						:id="item.categoryId"
						#default="{title ,color}"
					>
						<v-sheet
							min-width="100"
							max-width="159"
						>
								<span
									class="text-caption"
									:class="`text-${color}-accent-4`"
								>{{ title }}</span>
							<div class="font-weight-bold">{{ item.entryNumber }}</div>
						
						</v-sheet>
					</LogicEntryCategory>
				</template>
				<template #item.quantity="{item}">
					<b>{{ item.totalCount }}</b>
				</template>
				<template #item.weightInit="{value}">
					<b>{{ formatNum(value) }}</b>
				</template>
				<template #item.weightAddedMaterial="{value, item}">
						<span v-if="item.weightAddedStone || item.weightAddedMaterial">+ {{
								formatNum(value + item.weightAddedStone)
							}}</span>
				</template>
				<template #item.weightSpare="{value}">
						<span
							v-if="value"
							class="text-indigo"
						>{{ formatNum(value) }}</span>
				</template>
				<template #item.weightReturn="{item}">
					<div class="d-flex flex-column align-end">
						<div
							class="text-indigo font-weight-bold"
						>{{ formatNum(item.weightRemainingMaterial + item.weightRemainingStone) }}
						</div>
						<div
							v-if="item.weightRemainingMaterialAudit"
							class="d-flex flex-row ga-1 align-center justify-end"
						>
							<v-icon
								size="x-small"
								icon="mdi-recycle-variant"
							/>
							:
							<v-sheet
								width="40"
								class="text-caption text-purple-accent-4"
							>{{ formatNum(item.weightRemainingMaterialAudit) }}
							</v-sheet>
						</div>
					</div>
				</template>
				<template #item.weightUpdate="{value}">
					<span class="font-weight-bold">{{ formatNum(value) }}</span>
				</template>
				<template #item.weightLoss="{value}">
					<span class=" text-error">{{ formatNum(Math.abs(value)) }}</span>
					<div
						class="text-caption"
						v-if="value < 0"
					>លើស
					</div>
				</template>
				<template #item.action="{ index}">
					<v-btn
						color="error"
						size="small"
						text="ដកចេញ"
						append-icon="mdi-close-circle"
						variant="tonal"
						@click="items.splice(index, 1)"
					/>
				</template>
			</v-data-table-virtual>
			
			
			<div class="py-2 font-weight-bold text-body-2">សរុប:</div>
			<table class="w-100 border">
				<tr>
					<th>
						{{ $t('entryCount') }}
					</th>
					<th>
						{{ $t('jewelryCount') }}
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
					<td
						class="text-center"
						height="40"
					>{{ items.length }}
					</td>
					<td class="text-center">{{ sumArray(items, 'totalCount') }}</td>
					<td class="text-center font-weight-bold">{{ formatNum(sumArray(items, 'weightInit')) }}</td>
					<td class="text-center">{{ formatNum(sumArray(items, 'weightSpare')) }}</td>
					<td class="text-center">{{
							formatNum(sumArray(items, 'weightAddedStone') + sumArray(items, 'weightAddedMaterial'))
						}}
					</td>
					<td class="text-center">{{
							formatNum(sumArray(items, 'weightRemainingMaterial') + sumArray(items, 'weightRemainingStone'))
						}}
					</td>
					<td class="text-center">{{
							formatNum(sumArray(items, 'weightRemainingMaterialAudit'))
						}}
					</td>
					<td class="text-center font-weight-bold">{{
							formatNum(sumArray(items, 'weightUpdate'))
						}}
					</td>
					<td class="text-center">
						<span v-if="sumArray(items, 'weightLoss') < 0">{{ $t('over') }}</span>
						<span class="text-red font-weight-bold">{{
								formatNum(Math.abs(sumArray(items, 'weightLoss')))
							}}</span>
					</td>
				</tr>
			
			</table>
		</div>
		<v-divider/>
		<template #submit>
			<UtilBtnSubmit
				v-if="isPreview"
				@submit="dialog = true"
				:text="$t('save')"
			/>
		</template>
	</UtilDialogCard>
	<EntryClearanceDetail
		@close="emit('close', responseId)"
		v-if="responseId && !isPreview"
		:id="responseId"
	/>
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
					:disabled="loading"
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

</style>