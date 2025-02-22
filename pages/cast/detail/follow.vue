<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import type {Header} from "~/types/type";

const filter = ref({
	cast_date: useDateFormat(new Date(), "YYYY-MM-DD").value,
})

const selectedDate = (event: any) => {
	filter.value.cast_date = useDateFormat(event, 'YYYY-MM-DD').value;
	refresh()
}

const headers = ref<readonly Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		width: 180
	},
	{
		title: $t('jewelry'),
		key: 'jewelry',
		sortable: false,
		width: 300
	},
	{
		title: $t('status'),
		key: 'status',
		width: 40,
		align: 'center',
		sortable: false
	},
	{
		title: $t('weight') + $t('cast'),
		key: 'weightResult',
		sortable: false,
		width: 110,
		fixed: true
	},
	// {
	// 	title: $t('spare'),
	// 	key: 'weightSpare',
	// 	align: 'center',
	// 	sortable: false,
	// 	width: 20,
	// 	value: (item: any) => item.parentCode ? '' : item.weightSpare
	// },
	// {
	// 	title: $t('jeweller'),
	// 	key: 'weightJeweller',
	// 	align: 'end',
	// 	sortable: false,
	// 	value: (item: any) => item.parentCode ? '' : item.weightJeweller,
	// 	fixed: true
	// },
	
	{
		title: $t('progress'),
		key: 'productionStep',
		sortable: false,
		align: 'center',
		width: 140
	},
	{
		title: $t('average'),
		key: 'average',
		align: 'center',
		sortable: false,
		children: [
			{
				title: $t('debris'),
				key: 'weightRemainingMaterialAudit',
				align: 'center',
				sortable: false,
				width: 50,
				value: (item: any) => item.parentCode ? '' : item.weightRemainingMaterialAudit
			},
			{
				title: $t('loss'),
				key: 'weightLossActual',
				align: 'center',
				sortable: false,
				width: 50,
				value: (item: any) => item.parentCode ? '' : useUtil().numberFormatToFixed(item.weightLossActual)
			}
		]
	},
	{
		title: $t('finished'),
		key: 'weightFinished',
		width: 120,
		align: 'center'
	},
	{
		title: 'POS',
		key: 'pos',
		sortable: false,
		align: 'end',
		width: 200,
		value: (item: any) => item.weightOnSale
	}
]);

const {
	data,
	status,
	refresh
} = useLazyAsyncData('cast_jewelry_daily', async () => await useCast().listCastedDaily(filter.value));
const items = computed(() => {
	let list: any[] = [];
	if (status.value === 'success') {
		list = data.value
	}
	return list
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				text="back"
				rounded
				color="primary"
				class="font-weight-bold"
				prepend-icon="mdi-arrow-left-thin-circle-outline"
				variant="tonal"
			/>
		</template>
		<template #title>
			<h5>គ្រឿងចាក់ប្រចាំថ្ងៃ</h5>
		</template>
	</v-toolbar>
	<div class="pa-2">
		<CastUtilDaysInMonth @update:selected="selectedDate"/>
	</div>
	<v-divider/>
	<v-data-table-virtual
		density="compact"
		fixed-header
		:headers
		:height="$vuetify.display.height - 215"
		:loading="status == 'pending'"
		:items
	>
		<template #item.index="{index}">
			<b>{{ index + 1 }}</b>.
		</template>
		
		<template #item.customerId="{value, item}">
			
			<div
				v-if="item.parentCode"
				class="text-orange-accent-4"
			>
				គ្រឿងខ្វះ
			</div>
			<LogicCustomer
				:id="value"
				#default="{customerName, group}"
			>
				<div v-if="!item.parentCode">
					<b>{{ group }} </b>
					- <span>{{ customerName }}</span>
				</div>
			</LogicCustomer>
		</template>
		
		<template #item.jewelry="{item}">
			<UtilJewelryInformation
				:width="300"
				:hide-weight="true"
				:dialog-image="true"
				:item
				:custom-image="true"
			/>
		</template>
		
		<template #item.status="{value}">
			<CastUtilStatus :value/>
		</template>
		
		<template #item.weightResult="{value}">
			<b>{{ formatNumber(value) }}</b>
		</template>
		
		
		<template #item.productionStep="{value,item}">
			<v-hover #default="{props, isHovering}">
				<!--				<v-card-->
				<!--					v-bind="props"-->
				<!--					variant="flat"-->
				<!--					:color="isHovering? 'indigo' : ''"-->
				<!--					class="py-2 ga-2"-->
				<!--					@click="item.parentCode ? undefined : assemblyDetail(item)"-->
				<!--				>-->
				<!--					<UtilJewelryProductionStep-->
				<!--						:step="value"-->
				<!--					/>-->
				<!--					<v-sheet-->
				<!--						height="5"-->
				<!--						class="bg-transparent"-->
				<!--					/>-->
				<!--					<div class="text-caption">{{ $t(value.toLowerCase()) }}</div>-->
				<!--				</v-card>-->
			</v-hover>
		</template>
		<template #header.weightFinished="{column}">
			<div class="text-center text-success font-weight-bold d-flex flex-row justify-end align-center ga-2">
				<v-icon icon="mdi-check-decagram-outline"></v-icon>
				<div>{{ column.title }}</div>
			</div>
		</template>
		<template #item.weightFinished="{ item}">
			<div
				class="d-flex flex-column align-end justify-end ga-2"
				v-if="item.productionStep === 'FINISHED'"
			>
				<div>{{ item.lastJewelryUpdatedWeight }}</div>
			</div>
			<div
				class="d-flex flex-column align-end justify-end ga-2"
				v-else-if="item.productionStep === 'MERGED'"
			>
				<strong>{{ item.weightResult }}</strong>
			</div>
			<div v-else>
			</div>
		</template>
		
		<template #item.pos="{item, value}">
			<div>
				<div class="text-indigo font-weight-bold text-body-1">
					{{ value }}
				</div>
				<v-hover #default="{props, isHovering}">
					<div
						v-if="item.invoiceNumber"
						v-bind="props"
						:class="{'font-weight-bold text-decoration-underline cursor-pointer': isHovering}"
					>
						#{{ item.invoiceNumber }}
					</div>
				</v-hover>
			</div>
		</template>
		
		<!--		<template #bottom>-->
		<!--			<v-divider/>-->
		<!--			<div class="pa-2 d-flex flex-row align-center justify-end ga-2 text-subtitle-1">-->
		<!--				<div>{{ $t('actual') }}: <b>{{ formatNumber(data?.summary.weightActual) }}</b></div>-->
		<!--				,-->
		<!--				<div>{{ $t('casted') }}: <b>{{ formatNumber(data?.summary.weightResult) }}</b></div>-->
		<!--				,-->
		<!--				<div>{{ $t('root') }}: <b class="text-purple">{{-->
		<!--						formatNumber(data?.summary.weightRoot)-->
		<!--					}}</b></div>-->
		<!--				,-->
		<!--				<div>{{ $t('jw') }}:-->
		<!--					<b class="text-indigo-accent-4">{{ formatNumber(data?.summary.weightJewelryCut) }}</b>-->
		<!--				</div>-->
		<!--				,-->
		<!--				<div>{{ $t('loss') + $t('casted') }}:-->
		<!--					<b class="text-red-accent-2">{{-->
		<!--							formatNumber((data?.summary.castWeightShakeLoss + data?.summary.castWeightDebris + data?.summary.castWeightResultLoss - data?.summary.castWeightCutBalance))-->
		<!--						}}</b>-->
		<!--				</div>-->
		<!--				,-->
		<!--				<div>{{ $t('loss') + $t('jw') }}:-->
		<!--					<b class="text-red-accent-2">{{ formatNumber(data?.summary.entryWeightLoss) }}</b>-->
		<!--				</div>-->
		<!--				,-->
		<!--				<div>{{ $t('loss') + $t('total') }}:-->
		<!--					<v-chip-->
		<!--						size="small"-->
		<!--						variant="flat"-->
		<!--						color="red-accent-4"-->
		<!--						class=" font-weight-bold"-->
		<!--					>{{ formatNumber(data?.summary.totalWeightLoss) }}-->
		<!--					</v-chip>-->
		<!--				</div>-->
		<!--			</div>-->
		<!--		</template>-->
		<template #bottom>
			<v-divider/>
			<div class="pa-2">
				<v-btn text="print"></v-btn>
			</div>
		</template>
	</v-data-table-virtual>

</template>

<style scoped>

</style>