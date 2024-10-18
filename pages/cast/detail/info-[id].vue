<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {CastUtilJwProgressById} from "#components";


const {params} = useRoute();
const {back} = useRouter();

const loading = ref(false);
const isClosed = ref(false);
const dialog = ref(false);
const componentType = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {},
})

const {
	data,
	status: detailsStatus,
	refresh
} = await useLazyAsyncData('trackDetailById', () => useCast().trackDetailById(Number(params.id)));
watch(
	() => detailsStatus.value === 'success',
	() => {
		isClosed.value = data.value.summary.isClosed;
	}
)


const headers = ref<Header[]>([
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
				key: 'weightLoss',
				align: 'center',
				sortable: false,
				width: 50,
				value: (item: any) => item.parentCode ? '' : item.weightLoss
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

const cellClass = (cell: any) => {
	return cell.item.parentCode ? {class: `bg-blue-grey-lighten-5`} : ''
};


const assemblyDetail = (item: any) => {
	componentType.value = CastUtilJwProgressById;
	eventAndProp.value = {
		event: {
			close: () => {
				dialog.value = false
			},
		},
		prop: {
			item: item
		}
	}
	dialog.value = true
}

const closeEntry = async () => {
	loading.value = true;
	const res = await useCast().closableCast({
		castId: Number(params.id),
		photoUrls: null,
		note: null,
		isClosed: true
	});
	loading.value = false;
	if (res) {
		await refresh()
	}
};

</script>

<template>
	<v-toolbar
		density="compact"
		:color="isClosed ? 'green-lighten-4' : ''"
	>
		<template #prepend>
			<v-btn
				rounded
				prepend-icon="mdi-arrow-left-circle"
				variant="elevated"
				color="indigo"
				:text="$t('return')"
				@click="back"
			></v-btn>
		</template>
		<template #title>
			<div
				class="d-flex flex-row align-center ga-2"
				v-if="detailsStatus === 'success'"
			>
				<strong class="font-weight-bold text-indigo">{{ data?.summary.remark }}</strong>
				<span class="text-body-1"> ({{ data?.summary.entryNumber }})</span>
				<span class="text-body-2">{{ $t('castCreatedAt') }}:</span>
				<b class="text-body-2">
					<UtilDateView
						class="font-weight-bold text-h6"
						:date="data?.summary.progressUpdatedAt"
						format="DD/MM/YYYY"
						:show-day="false"
						:show-time-ago="false"
					/>
				</b>
			</div>
		</template>
		<template #append>
			<v-btn
				icon="mdi-restart"
				@click="refresh"
			/>
		</template>
	</v-toolbar>
	<div
		v-if="detailsStatus==='pending'"
		class="text-center pa-4"
	>Loading data!
	</div>
	<div v-if="detailsStatus === 'error'">
		Fetch data error!
	</div>
	<div
		v-if="detailsStatus==='success'"
	>
		<v-row
			dense
			no-gutters
		>
			<v-col
				cols="9"
				class="pa-1 pr-0"
			>
				<v-data-table-virtual
					fixed-header
					density="compact"
					hover
					class="text-body-2 border rounded"
					:headers
					:items="data.records"
					:height="$vuetify.display.height - 210"
					:cell-props="cellClass"
				>
					<template #top>
						<div class="pa-4 text-center"><strong class="text-center">គ្រឿងក្នុងពុម្ភ</strong></div>
						<v-divider/>
					</template>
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
							<v-card
								v-bind="props"
								variant="flat"
								:color="isHovering? 'indigo' : ''"
								class="py-2 ga-2"
								@click="item.parentCode ? undefined : assemblyDetail(item)"
							>
								<UtilJewelryProductionStep
									:step="value"
								/>
								<v-sheet
									height="5"
									class="bg-transparent"
								/>
								<div class="text-caption">{{ $t(value.toLowerCase()) }}</div>
							</v-card>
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
					
					<template #bottom>
						<v-divider/>
						<div class="pa-2 d-flex flex-row align-center justify-end ga-2 text-subtitle-1">
							<div>{{ $t('actual') }}: <b>{{ formatNumber(data?.summary.weightActual) }}</b></div>
							,
							<div>{{ $t('casted') }}: <b>{{ formatNumber(data?.summary.weightResult) }}</b></div>
							,
							<div>{{ $t('root') }}: <b class="text-purple">{{
									formatNumber(data?.summary.weightRoot)
								}}</b></div>
							,
							<div>{{ $t('jw') }}:
								<b class="text-indigo-accent-4">{{ formatNumber(data?.summary.weightJewelryCut) }}</b>
							</div>
							,
							<div>{{ $t('loss') + $t('casted') }}:
								<b class="text-red-accent-2">{{ formatNumber(data?.summary.castWeightLoss) }}</b>
							</div>
							,
							<div>{{ $t('loss') + $t('jw') }}:
								<b class="text-red-accent-2">{{ formatNumber(data?.summary.entryWeightLoss) }}</b>
							</div>
							,
							<div>{{ $t('loss') + $t('total') }}:
								<v-chip
									size="small"
									variant="flat"
									color="red-accent-4"
									class=" font-weight-bold"
								>{{ formatNumber(data?.summary.totalWeightLoss) }}
								</v-chip>
							</div>
						</div>
					</template>
				
				</v-data-table-virtual>
			
			</v-col>
			<v-col
				cols="3"
				class="pa-1"
			>
				<v-card
					rounded
					border
					elevation="0"
					class="fill-height pa-1 d-flex flex-column "
				>
					<div class="pb-2 text-center text-capitalize pt-2 text-body-2 font-weight-bold">
						{{ $t('total') + $t('cast') }}
					</div>
					<v-divider/>
					<v-card-text class="pa-1">
						<div class="text-subtitle-2 font-weight-bold pa-2 text-purple">
							<v-icon icon="mdi-fire"/>
							<span class="px-3 text-decoration-underline">ដំណើរការចាក់</span>
						</div>
						
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('actual') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									class="font-weight-bold"
									:model-value="data?.summary.weightActual"
								></v-text-field>
							</v-col>
							<v-col cols="4"></v-col>
						</v-row>
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('casted') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									class="font-weight-bold"
									:model-value="data?.summary.weightResult"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="data?.summary.weightActual"
										:value-b="data?.summary.weightResult"
									/>
								
								</div>
							</v-col>
						</v-row>
						
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('debris') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									:model-value="data?.summary.weightDebris"
								></v-text-field>
							</v-col>
							<v-col cols="4">
							</v-col>
						</v-row>
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('clean') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									:model-value="data?.summary.weightClean"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="data?.summary.weightResult"
										:value-b="data?.summary.weightDebris + data?.summary.weightClean"
									/>
								
								</div>
							</v-col>
						</v-row>
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('shake') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									:model-value="data?.summary.weightShake"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="data?.summary.weightClean"
										:value-b="data?.summary.weightShake"
									/>
								
								</div>
							</v-col>
						</v-row>
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('root') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									class="font-weight-bold"
									:model-value="data?.summary.weightRoot"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="data?.summary.weightShake"
										:value-b="data?.summary.weightRoot + data?.summary.weightJewelry"
									/>
								
								</div>
							</v-col>
						</v-row>
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('jewelry') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									class="font-weight-bold"
									:model-value="data?.summary.weightJewelry"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
								
								</div>
							</v-col>
						</v-row>
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('cut') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									class="font-weight-bold"
									:model-value="data?.summary.weightJewelryCut"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="data?.summary.weightJewelry"
										:value-b="data?.summary.weightJewelryCut"
									/>
								</div>
							</v-col>
						</v-row>
						
						<div class="text-subtitle-2 font-weight-bold pa-2 text-indigo">
							<v-icon icon="mdi-account-hard-hat-outline"/>
							<span class="px-3 text-decoration-underline">{{ $t('assemblySetup') }}</span>
						</div>
						
						<!--						<v-row-->
						<!--							dense-->
						<!--							no-gutters-->
						<!--							class="ga-2 pa-2"-->
						<!--							align="center"-->
						<!--						>-->
						<!--							<v-col>{{ $t('spare') }}៖</v-col>-->
						<!--							<v-col cols="5">-->
						<!--								<v-text-field-->
						<!--									readonly-->
						<!--									reverse-->
						<!--									hide-details-->
						<!--									:model-value="data?.summary.weightSpare"-->
						<!--								></v-text-field>-->
						<!--							</v-col>-->
						<!--							<v-col cols="4">-->
						<!--							</v-col>-->
						<!--						</v-row>-->
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('loss') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									class=" text-error"
									:model-value="data?.summary.entryWeightLoss"
								></v-text-field>
							</v-col>
							<v-col cols="4">
							</v-col>
						</v-row>
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('debris') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									:model-value="data?.summary.weightDebris"
								></v-text-field>
							</v-col>
							<v-col cols="4">
							</v-col>
						</v-row>
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('finished') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									class="font-weight-bold"
									:model-value="data?.summary.jewelryLastUpdatedWeight"
								></v-text-field>
							</v-col>
							<v-col cols="4">
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions>
						
						<CastPrintClosed
							:details="data.records"
							:summary="data.summary"
							#default="{print}"
						>
							<v-btn
								v-if="!isClosed"
								@click="closeEntry"
								:loading
								height="48"
								class="font-weight-bold"
								block
								variant="elevated"
								:text="$t('close') + $t('entry')"
								append-icon="$success"
							></v-btn>
							<v-btn
								v-if="isClosed"
								@click="print"
								height="48"
								block
								color="success"
								variant="tonal"
								:text="$t('print')"
								append-icon="mdi-printer"
							>
							</v-btn>
						</CastPrintClosed>
					</v-card-actions>
				</v-card>
			</v-col>
		</v-row>
	</div>
	<v-dialog
		width="auto"
		v-model="dialog"
		persistent
	>
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>