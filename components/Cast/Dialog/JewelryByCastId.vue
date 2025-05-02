<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {CastUtilJwProgressById} from "#components";
import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>()
const summary = ref()
const {
	data,
	status,
} = useLazyAsyncData(`cast_jewelry${prop.item.id}`, async () => await useCast().listCastedDaily({
	cast_date: useDateFormat(prop.item.castDate, 'YYYY-MM-DD').value
}));
const items = computed(() => {
	let list: any[] = [];
	if (status.value === 'success') {
		list = data.value.records;
		list = list.filter(item => item.castId == prop.item.id);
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
const headers = ref<readonly Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	// {
	// 	title: $t('resource'),
	// 	key: 'resource',
	// 	sortable: false,
	// 	align: 'start',
	// 	width: 120,
	//
	// },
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
	// {
	// 	title: 'POS',
	// 	key: 'pos',
	// 	sortable: false,
	// 	align: 'end',
	// 	width: 200,
	// 	value: (item: any) => item.weightOnSale
	// }
]);
const dialog = ref(false)
const component = shallowRef();
const componentEventAndProp = shallowRef({
	event: {},
	prop: {}
})

const isFinished = ref<true | false | 'all'>('all')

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
</script>

<template>
	<UtilDialogCard
		icon="list-status"
		:title="$t('jewelriesByCast')"
		@close="emit('close')"
	>
		<template #header>
			<v-chip
				color="primary"
				variant="flat"
			>{{ item.remark }}
			</v-chip>
			<span>{{ item.entryNumber }}</span>
		</template>
		<v-data-table-virtual
			fixed-header
			hover
			class="text-body-2"
			:loading="status == 'pending'"
			:headers
			:height="700"
			:items
		>
			<template #loading>
				<UtilLoading/>
			</template>
			<template #no-data>
				<UtilEmpty/>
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
			
			<template #bottom>
				<v-divider/>
				<div class="pa-1 pt-2 ga-1 d-flex flex-row align-center">
					<v-spacer/>
					<div>
						<v-btn-toggle
							border
							mandatory
							v-model="isFinished"
							divided
						>
							<v-btn value="all">{{ $t('all') }}
								<b class="text-lowercase">(x{{
										item.totalCount
									}})</b>
							</v-btn>
							<v-btn
								prepend-icon="mdi-check-decagram"
								:value="true"
								color="success"
							>{{ $t('finished') }}
								<b class="text-lowercase">(x{{ item.totalFinished }})</b>
							</v-btn>
							<v-btn
								color="orange-darken-1"
								:value="false"
								prepend-icon="mdi-progress-wrench"
							>
								<template #default>
									<span>{{ $t('unfinished') }}</span>
									<b class="text-lowercase">(x{{
											item.totalCount - item.totalFinished
										}})</b>
								</template>
							</v-btn>
						</v-btn-toggle>
					</div>
					<!--					<v-sheet-->
					<!--						width="200"-->
					<!--						class="mx-2"-->
					<!--					>-->
					<!--					</v-sheet>-->
				</div>
			
			</template>
		</v-data-table-virtual>
	</UtilDialogCard>
	<v-dialog
		v-model="dialog"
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