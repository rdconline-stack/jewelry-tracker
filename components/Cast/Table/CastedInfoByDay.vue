<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import type {Header} from "~/types/type";
import {CastDialogEntryByCastId, CastUtilJwProgressById} from "#components";

const prop = defineProps<{
	item: any
}>();

const emit = defineEmits<{
	(e: 'close'): void;
}>();
const summary = ref<any>();

const headers = ref<readonly Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('resource'),
		key: 'resource',
		sortable: false,
		align: 'start',
		width: 120,
		
	},
	{
		title: $t('progress'),
		key: 'manufacturingStage',
		sortable: false,
		align: 'center',
		width: 150,
		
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
		title: $t('status') + $t('cast'),
		key: 'status',
		width: 120,
		align: 'center',
		sortable: false,
		fixed: true
	},
	
	{
		title: $t('weight') + $t('cast'),
		key: 'weightResult',
		sortable: false,
		width: 110,
		
	},
	
	{
		title: $t('debris') + '♻',
		key: 'weightRemainingMaterialAudit',
		align: 'center',
		sortable: false,
		width: 50,
		value: (item: any) => item.parentCode ? '' : formatNum(item.weightRemainingMaterialAudit)
	},
	{
		title: $t('loss'),
		key: 'weightLossActual',
		align: 'center',
		sortable: false,
		width: 50,
		value: (item: any) => item.parentCode ? '' : `${item.weightLossActual < 0 ? '(លើស) ' : ''} ${formatNum(Math.abs(item.weightLossActual), 'standard', 2)}`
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
} = useLazyAsyncData('cast_jewelry_daily', async () => await useCast().listCastedDaily({
	cast_date: useDateFormat(prop.item.start, 'YYYY-MM-DD').value
}));
const items = computed<any>(() => {
	let list: any[] = [];
	if (status.value === 'success') {
		list = data.value.records;
		if (selectedCast.value || isFinished.value == 'all') {
			list = list.filter((item: any) => item.castId === selectedCast.value.id);
		}
		if (isFinished.value == false) {
			list = list.filter((item: any) => !item.isFinished);
		}
		if (isFinished.value == true) {
			list = list.filter((item: any) => item.isFinished);
		}
		
		summary.value = data.value.summary
	}
	return list
});
// const casts = computed(() => {
// 	const mappedData = items.value.map((item: any) => ({
// 		castId: item.castId,
// 		entryNumber: item.entryNumber,
// 		remark: item.remark,
// 		materialCode: item.materialCode,
// 		netLevel: item.netLevel,
// 	}));
// 	const uniqueData = Array.from(
// 		new Map(mappedData.map(obj => [JSON.stringify(obj), obj])).values()
// 	);
// 	const finalData: any[] = [];
// 	uniqueData.forEach((item: any) => {
// 		finalData.push({
// 			...item,
// 			total: items.value.filter((it: any) => item.castId === it.castId).length,
// 			finished: items.value.filter((it: any) => item.castId === it.castId && it.isFinished).length,
// 		});
// 	})
// 	return finalData;
// })

const dialog = ref(false)
const component = shallowRef();
const componentEventAndProp = shallowRef({
	event: {},
	prop: {}
})

const isFinished = ref<true | false | 'all'>('all')

const switchSide = ref<'parent' | 'child'>('parent')
const stageDetail = (item: any) => {
	component.value = CastUtilJwProgressById;
	componentEventAndProp.value = {
		prop: {
			item: item
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
};
const selectedCast = ref()
const percentCastProgress = computed(() => parseFloat(selectedCast.value.totalFinished) / parseFloat(selectedCast.value.totalCount) * 100)
const {
	data: cast,
	status,
	refresh
} = await useLazyAsyncData(`casted_daily${prop.item.startDate}}`, async () => await useCast().listCast({
	dateFilter: 'cast_date',
	startDate: useDateFormat(prop.item.start, 'YYYY-MM-DD').value,
	endDate: useDateFormat(prop.item.start, 'YYYY-MM-DD').value
}));

const onSelectedCast = (item: any) => {
	switchSide.value = 'child';
	selectedCast.value = item
};
const onEntryByCastId = () => {
	component.value = CastDialogEntryByCastId;
	componentEventAndProp.value = {
		event: {
			close: (event: any) => {
				if (event) {
					switchSide.value = 'parent'
					refresh()
				}
				dialog.value = false
			}
		},
		prop: {item: selectedCast.value}
	}
	dialog.value = true
}
</script>

<template>
	<v-card>
		<v-card-title class="text-body-1 d-flex flex-row align-center ga-2">
			<v-btn
				prepend-icon="mdi-close-circle"
				text="close"
				rounded
				variant="tonal"
				class="font-weight-bold"
				@click="emit('close')"
				v-if="switchSide === 'parent'"
			/>
			<v-btn
				prepend-icon="mdi-close-circle"
				:text="$t('back')"
				rounded
				variant="tonal"
				class="font-weight-bold"
				@click="switchSide = 'parent'"
				v-if="switchSide === 'child'"
			/>
			<h4>តារាងតាមដានចាក់តាមថ្ងៃ</h4>
			<b>{{ useDateFormat(item.start, 'dddd DD/MM/YYYY').value }}</b>
			<span class="text-capitalize">{{ useTimeAgo(item.start).value }}</span>
			<v-spacer/>
			<v-btn
				v-if="switchSide=='child'"
				@click="onEntryByCastId"
				append-icon="mdi-account-wrench"
			>{{ $t('entry') + $t('jeweller') }}
			</v-btn>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-0">
			<div v-if="status == 'pending'">
				<UtilLoading/>
			</div>
			<div v-if="status == 'success'">
				<div
					v-if="switchSide == 'parent' && cast"
					class="d-flex flex-row pa-0"
				>
					<v-sheet
						:height="$vuetify.display.height-65"
						class="d-flex flex-fill flex-row align-start justify-start align-content-start flex-wrap ga-2 pa-2 overflow-y-auto"
					>
						<CastCardProgress
							v-for="c in cast.records"
							:item="c"
							@selected="onSelectedCast(c)"
						>
						</CastCardProgress>
					</v-sheet>
				</div>
				<v-data-table-virtual
					v-if="switchSide =='child'"
					fixed-header
					hover
					class="text-body-2"
					:headers
					:height="$vuetify.display.height - 110"
					:items
				>
					<template #no-data>
						<v-sheet
							class="pa-2 d-flex flex-row justify-center"
						>
							<UtilEmpty text="គ្មានពត៏មាន!"/>
						</v-sheet>
					</template>
					<template #item.index="{index}">
						<b>{{ index + 1 }}</b>.
					</template>
					<template #item.resource="{item}">
						<div class="d-flex flex-column align-start ga-1">
							<strong>{{ item.entryNumber }}</strong>
							<div class="d-flex ga-2 align-center">
								<v-chip
									:color="item.remark == 0 ? 'orange' : 'indigo' "
									variant="flat"
								>{{ item.remark }}
								</v-chip>
								<span v-if="item.remark==0">ពុម្ភដៃ</span></div>
						</div>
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
							<div>
								<b>{{ group }} </b>
								- <span>{{ customerName }}</span>
							</div>
						</LogicCustomer>
					</template>
					
					<template #item.jewelry="{item}">
						<UtilJewelryInformation
							:width="350"
							:hide-weight="true"
							:dialog-image="true"
							:item
							:custom-image="false"
							:show-material="true"
						/>
					</template>
					
					<template #item.status="{value}">
						<CastUtilStatus :value/>
					</template>
					
					<template #item.weightResult="{value}">
						<b class="text-indigo">{{ formatNum(value) }}</b>
					</template>
					
					<template #item.manufacturingStage="{value, item}">
						<JewelryStatusManufacturingStage
							@stage:selected="stageDetail(item)"
							:stage="value"
							:status="item.manufacturingStageStatus"
						/>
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
							v-if="item.productionStep === 'FINISHED' || item.productionStep === 'BROKEN'"
						>
							<div>
								<span
									class="text-error mr-2"
									v-if="item.productionStep === 'BROKEN'"
								>
									({{ $t('broken') }})
								</span>
								<b class="text-success">{{ formatNum(item.lastJewelryUpdatedWeight) }}</b>
							</div>
						</div>
						<div
							class="d-flex flex-column align-end justify-end ga-2"
							v-else-if="item.productionStep === 'MERGED'"
						>
							<strong>{{ formatNum(item.weightResult) }}</strong>
						</div>
						<div v-else>
							<span class="text-caption text-error">{{ $t('unfinished') }}</span>
						</div>
					</template>
					
					<template #item.pos="{item, value}">
						<div>
							<div class="text-indigo font-weight-bold text-body-1">
								{{ formatNum(value) }}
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
					
					<template #top>
						<div class="pa-1 ga-1 d-flex flex-row align-center">
							<v-spacer/>
							<div>
								<v-btn-toggle
									border
									mandatory
									v-model="isFinished"
									divided
								>
									<v-btn value="all">{{ $t('all') }} <b class="text-lowercase">(x{{
											selectedCast.totalCount
										}})</b></v-btn>
									<v-btn
										prepend-icon="mdi-check-decagram"
										:value="true"
										color="success"
									>{{ $t('finished') }}
										<b class="text-lowercase">(x{{ selectedCast.totalFinished }})</b>
									</v-btn>
									<v-btn
										color="orange-darken-1"
										:value="false"
										prepend-icon="mdi-progress-wrench"
									>
										<template #default>
											<span>{{ $t('unfinished') }}</span>
											<b class="text-lowercase">(x{{
													selectedCast.totalCount - selectedCast.totalFinished
												}})</b>
										</template>
									</v-btn>
								</v-btn-toggle>
							</div>
							<v-sheet
								width="200"
								class="mx-2"
							>
								<v-progress-linear
									height="25"
									:color="colorPercent(percentCastProgress)"
									:model-value="percentCastProgress"
								>
								</v-progress-linear>
							</v-sheet>
						</div>
						<v-divider/>
					</template>
				</v-data-table-virtual>
			</div>
		</v-card-text>
	</v-card>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="component"
			v-bind="componentEventAndProp.prop"
			v-on="componentEventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>