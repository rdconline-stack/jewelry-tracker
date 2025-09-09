<script
	setup
	lang="ts"
>
const prop = defineProps<{
	castId: number,
}>();
const emit = defineEmits<{
	(e: 'close'): void
	(e: 'selected', arr: any[]): void
}>();
const id = computed(() => prop.castId);
const title = 'ជ្រើសរើសគ្រឿងទាំងអស់ក្នុងពុម្ភ';
const icon = 'check-all';
const detail = ref<any>();
const items = ref<any[]>([]);
const loading = ref(false);
const fetchData = async () => {
	loading.value = true;
	try {
		const {info, details} = await useCast().infoById(prop.castId)
		console.log(info);
		if (info) detail.value = info;
		if (details) items.value = details;
	} catch (error) {
		console.log(error)
	} finally {
		loading.value = false;
	}
};

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('jw'),
		key: 'info',
		align: 'center',
		sortable: false,
	},
	{
		title: $t('weight') + $t('cut'),
		key: 'weightResult',
		align: 'end',
		sortable: false,
	}
]
const label = computed(() => {
	return [
		{
			icon: 'mdi-content-cut',
			title: 'កាត់គ្រឿង',
			description: 'តម្រូវកាត់គ្រឿងទាំងអស់',
			state: !(Array.from(items.value).some((item) => item.status === 'cast')),
		},
		// {
		// 	icon: 'mdi-weight-gram',
		// 	title: 'ស្មើរទម្ងន់',
		// 	description: 'ទម្ងន់កាត់ពីពម្ភមិនស្មើទម្ងន់ត្រូវផ្តល់ជាង',
		// 	state: sumKeys(items.value, ['weightResult']) === detail.value?.weightJewelryCut
		// },
		{
			icon: 'mdi-plus-minus-box',
			title: 'ទម្ងន់ពុម្ភកាត់បាត់',
			description: 'ទម្ងន់កាត់បាត់ពីពុម្ភមិនលើសឫ ខ្វះ 5',
			state: !(Math.abs(detail.value?.weightJewelry - detail.value?.weightJewelryCut) > 5)
		},

	]
})
const validate = computed(() => {
	const stateLabel = label.value.every(l => l.state)
	console.log(stateLabel)
	if (!(detail.value || items.value)) return false;
	if (!stateLabel) return false
	return (items.value.length > 0);
})
const arrCut = computed(() => {
	return Array.from(items.value)
		.filter(item => item.status === 'cut' && !item.parentCode)
		.map(item => ({
			...item,
			castEntryNumber: detail.value?.entryNumber,
			castRemark: detail.value?.remark,
		}))
})
const selected = () => {
	if (items.value.length === 0) return;
	emit('selected', arrCut.value)
}
onMounted(() => {
	fetchData();
})
</script>

<template>
	<UtilDialogCard
		:icon
		:title
		@close="emit('close')"
	>
		<v-sheet
			height="600"
			width="700"
			v-if="loading"
		>
			<UtilLoading/>
		</v-sheet>
		<v-sheet
			v-else
			width="700"
		>
			<div
				class="d-flex flex-row justify-space-between pa-2 text-body-2"
				v-if="detail"
			>
				<div class="d-flex flex-column ga-1">
					<div>Nº៖ &nbsp;<b>{{ detail?.entryNumber }}</b>
						<span>({{ useDateFormat(detail?.createdAt, 'DD/MM/YY hh:mm A').value }})</span>
					</div>
					<div>បង្កើ់តដោយ៖
						<b>{{ detail?.createdByProfile.fullName }} {{
							}}</b>
					</div>
				</div>
				<div class="text-center d-flex flex-column ga-1 align-end">
					<div>
						លេខពុម្ភ៖ &nbsp;
						<b class="text-indigo-darken-4">{{ detail?.remark }}</b>
						&nbsp;({{ detail?.materialCode }}-{{ detail?.netLevel }}%)
					</div>
					<div>
						ទឹកជាក់ស្តែង៖
						<b>{{ detail?.actualNetLevel }}%</b>
						ថ្ងៃចាក់៖
						<b
							class="pl-1"
						>{{ useDateFormat(detail?.castDate, 'DD/MM/YYYY') }}</b>
					</div>
				</div>
			</div>
			<table class=" w-100 text-body-2">
				<tbody>
				<tr class="text-center">
					<td
						rowspan="2"
						class="font-weight-bold"
					>
						{{ $t('total') }}
					</td>
					<td width="200">គ្រឿង</td>
					<td width="180">ទម្ងន់កាត់</td>
					<td
						width="180"
						class="text-error font-weight-bold"
					>បាត់
					</td>
				</tr>
				<tr class="text-center">
					<td
					>
						<span>{{ formatNum(detail?.weightJewelry) }}</span>
					</td>
					<td
						class="bg-indigo-lighten-5 py-3 font-weight-bold"
					>
						&nbsp;{{ formatNum(detail?.weightJewelryCut) }}
					</td>
					<td class="text-error font-weight-bold bg-red-lighten-5">
						{{ formattedWeight(detail?.weightJewelry - detail?.weightJewelryCut) }}
					</td>
				</tr>
				</tbody>
			</table>
			<v-data-table-virtual
				class="border mt-1"
				density="comfortable"
				height="550"
				fixed-header
				:headers
				:items
			>
				<template #item.index="{ index }">
					<span>{{ index + 1 }}</span>
				</template>
				<template #item.info="{item}">
					<div>
						<UtilJewelryInformation
							:hide-weight="true"
							:dialog-image="true"
							:show-material="false"
							:show-category="true"
							:item
							:width="350"
						/>
					</div>
				</template>
				<template #header.weightResult="{column}">
					<v-chip
						label
						append-icon="mdi-content-cut"
					>{{ column.title }}
					</v-chip>
				</template>
				<template #item.weightResult="{value, item}">
					<v-chip
						v-if="item.status==='broken'"
						color="error"
						size="small"
					>{{ $t(item.status) }}
					</v-chip>
					<v-chip
						label
						v-if="item.status=== 'cast'"
						size="small"
						color="accent"
					>មិនទាន់កាត់
					</v-chip>
					<span
						v-if="value"
						class="font-weight-bold ml-2"
						:class="item.status === 'broken'? 'text-error' : 'text-success'"
					>{{ formatNum(value) }}</span>
				</template>
				<template #bottom>
					<v-divider/>
					<div class="pa-2 d-flex flex-row align-center">សរុបចំនួន៖ <b class="mx-2">{{
							arrCut.length
						}}</b>
						<v-spacer/>
						ទម្ងន់អាចដាក់ឲ្យជាង៖
						<v-chip
							class="ml-2"
							color="accent"
							variant="elevated"
						>{{ formatNum(sumKeys(items, ['weightResult'])) }}
						</v-chip>
					</div>
				</template>
			</v-data-table-virtual>
		</v-sheet>
		<template #submit>
			<v-menu
				location="top center"
				open-on-hover
			>
				<template v-slot:activator="{ props }">
					<div
						v-bind="props"
					>
						<v-btn
							variant="elevated"
							color="primary"
							:disabled="!validate"
							@click="validate ? selected() : undefined"
						>
							{{ $t('pick') }}
						</v-btn>

					</div>
				</template>

				<v-list
					v-if="!validate"
					min-width="300"
					lines="two"
					class="ma-0 pa-0"
				>
					<v-list-item
						class="text-body-2"
						density="compact"
						v-for="(item, index) in label"
						:key="index"
						:class="{'border-b': index < label.length}"
					>
						<template #prepend>
							<v-avatar
								:icon="item.icon"
								variant="tonal"
							/>
						</template>
						<template #title><span class="text-body-2">{{ item.title }}</span></template>
						<template #subtitle>
							<span class="text-caption">{{ item.description }}</span>
						</template>
						<template #append>
							<v-icon
								v-if="item.state"
								color="success"
								icon="mdi-check-circle-outline"
							/>
							<v-icon
								v-else
								color="error"
								icon="mdi-alert-circle"
							/>
						</template>
					</v-list-item>
				</v-list>
			</v-menu>

		</template>
	</UtilDialogCard>
</template>

<style scoped>
table, th, td {
	border: 1px solid grey;
	border-collapse: collapse;
	@media print {
		font-size: 10px;

	}
}

div {
	@media print {
		font-size: 10px;
	}
}

.font-12 {
	@media print {
		font-size: 12px;
	}
}

.font-11 {
	@media print {
		font-size: 11px;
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