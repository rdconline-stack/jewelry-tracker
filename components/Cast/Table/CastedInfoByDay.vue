<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import type {Header} from "~/types/type";
import {CastUtilJwProgressById} from "#components";

const prop = defineProps<{
	item: any
}>();

const emit = defineEmits<{
	(e: 'close'): void;
}>()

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
	// {
	// 	title: $t('progress'),
	// 	key: 'productionStep',
	// 	sortable: false,
	// 	align: 'center',
	// 	width: 150,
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
} = useLazyAsyncData('cast_jewelry_daily', async () => await useCast().listCastedDaily({
	cast_date: useDateFormat(prop.item.start, 'YYYY-MM-DD').value
}));
const items = computed(() => {
	let list: any[] = [];
	if (status.value === 'success') {
		list = data.value.records
	}
	return list
});
const dialog = ref(false)
const component = shallowRef();
const componentEventAndProp = shallowRef({
	event: {},
	prop: {}
})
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
			/>
			<span>តារាងតាមដានចាក់តាមថ្ងៃ</span>
			<b>{{ useDateFormat(item.start, 'dddd DD/MM/YYYY').value }}</b>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-0">
			<v-data-table-virtual
				fixed-header
				hover
				class="text-body-2"
				:headers
				:height="$vuetify.display.height - 55"
				:loading="status == 'pending'"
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
					<b class="text-indigo">{{ formatNumber(value) }}</b>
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
				
				<!--				<template #bottom>-->
				<!--					<v-divider/>-->
				<!--					<div class="pa-1 ga-3 d-flex flex-row align-center">-->
				<!--						<v-switch-->
				<!--							density="compact"-->
				<!--							inset-->
				<!--							color="orange-darken-3"-->
				<!--							label="orange-darken-3"-->
				<!--							value="orange-darken-3"-->
				<!--							hide-spin-buttons-->
				<!--							hide-details-->
				<!--							v-model="isGroupBy"-->
				<!--						>-->
				<!--							<template #label>-->
				<!--								<span class="font-weight-black text-indigo">មើលជាពុម្ភ</span>-->
				<!--							</template>-->
				<!--						</v-switch>-->
				<!--						<v-divider vertical/>-->
				<!--						<template v-if="summary">-->
				<!--							<div>ចំនួនពុម្ភ៖<b class="px-2 text-indigo">{{ summary.totalEntryCount || 0 }}</b>,</div>-->
				<!--							<div>ចំនួនគ្រឿងសរុប៖<b class="px-2 text-indigo">{{ summary.totalJewelryCount || 0 }}</b>,-->
				<!--							</div>-->
				<!--							<div>ចំនួនគ្រឿងខ្វះ៖<b class="px-2 text-indigo">{{-->
				<!--									summary.totalJewelryComplementCount || 0-->
				<!--								}}</b>-->
				<!--							</div>-->
				<!--							<div>ខូច៖<b class="px-2 text-error">{{ summary.totalJewelryBroken || 0 }}</b></div>-->
				<!--							<v-spacer/>-->
				<!--							<template v-if="progressPercent">-->
				<!--								<strong>{{ summary.totalJewelryFinished }} /{{ summary.totalJewelryCount }} </strong>-->
				<!--								<v-sheet-->
				<!--									width="200"-->
				<!--									class="mx-3"-->
				<!--								>-->
				<!--									<v-progress-linear-->
				<!--										-->
				<!--										height="25"-->
				<!--										:color="colorPercent(progressPercent * 100)"-->
				<!--										:model-value="progressPercent * 100"-->
				<!--									>-->
				<!--									</v-progress-linear>-->
				<!--								</v-sheet>-->
				<!--							</template>-->
				<!--						</template>-->
				<!--						<v-btn-->
				<!--							@click="onPrint"-->
				<!--							:disabled="items.length === 0"-->
				<!--							width="200"-->
				<!--							text="print"-->
				<!--							append-icon="mdi-printer"-->
				<!--						></v-btn>-->
				<!--					</div>-->
				<!--				</template>-->
			</v-data-table-virtual>
		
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