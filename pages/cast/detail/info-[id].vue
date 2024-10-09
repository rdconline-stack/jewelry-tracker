<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {CastUtilJwProgressById} from "#components";


const {params} = useRoute();
const {back} = useRouter();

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
	},
	{
		title: $t('spare'),
		key: 'weightSpare',
		align: 'center',
		sortable: false,
		width: 20,
		value: (item: any) => item.status !== 'broken' ? (item.weightSpare || 0) : ''
	},
	{
		title: $t('jeweller'),
		key: 'weightJeweller',
		align: 'end',
		sortable: false,
		fixed: true
	},
	{
		title: $t('assemblySetup'),
		key: 'entry',
		sortable: false,
		align: 'center',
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
			},
			{
				title: $t('loss'),
				key: 'weightLoss',
				align: 'center',
				sortable: false,
				width: 50,
				value: (item: any) => item.status !== 'broken' ? (item.weightLoss || 0) : ''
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
		value: (item: any) => item.weightOnSale
	}
]);

const summary = ref({
	actual: 8155,
	casted: 8155,
	debris: 0,
	clean: 8142,
	shake: 8125,
	root: 5958,
	jewelries: 2160,
	jewelriesCut: 2158,
	spare: 123,
	loss: 23,
	debrisAfterCast: 234,
	finished: 2008,
})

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
const viewInvoice = (jewelryId: number) => {
	useUtil().testJson(jewelryId)
}


</script>

<template>
	<v-toolbar density="compact">
		<v-btn
			rounded
			prepend-icon="mdi-arrow-left-circle"
			variant="elevated"
			color="indigo"
			:text="$t('return')"
			@click="back"
		></v-btn>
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
			<v-col cols="9">
				<v-data-table-virtual
					density="compact"
					hover
					class="text-body-2 border-e"
					:headers
					:items="data.records"
				>
					<template #top>
						<div class="pa-4 text-center"><strong class="text-center">គ្រឿងក្នុងពុម្ភ</strong></div>
						<v-divider/>
					</template>
					<template #item.index="{index}">
						<b>{{ index + 1 }}</b>.
					</template>
					
					<template #item.customerId="{value}">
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
					
					<template #item.entry="{item}">
						<!--						<v-hover-->
						<!--							#default="{-->
						<!--								props, isHovering-->
						<!--							}"-->
						<!--						>-->
						<!--							<v-card-->
						<!--								v-if="item.weightResult"-->
						<!--								@click="assemblyDetail(item)"-->
						<!--								v-bind="props"-->
						<!--								min-width="120"-->
						<!--								max-width="200"-->
						<!--								class="d-flex flex-row justify-space-between pa-2 py-4"-->
						<!--								:class="{'text-white font-weight-bold cursor-pointer bg-indigo':isHovering}"-->
						<!--							>-->
						<!--								<v-icon icon="mdi-file-cad"/>-->
						<!--								<v-spacer/>-->
						<!--								<div class="text-end">-->
						<!--									{{ $t('info') }}-->
						<!--								</div>-->
						<!--							</v-card>-->
						<!--						</v-hover>-->
						<v-btn
							variant="tonal"
							color="success"
							@click="assemblyDetail(item)"
							rounded
							:text="$t('detail')"
							append-icon="mdi-progress-wrench"
						></v-btn>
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
						<div v-else>
							not finished yet!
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
				</v-data-table-virtual>
			</v-col>
			<v-col
				cols="3"
				class="pa-2"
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
									v-model="summary.actual"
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
									v-model="summary.casted"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="summary.actual"
										:value-b="summary.casted"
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
									v-model="summary.debris"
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
									v-model="summary.clean"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="summary.casted"
										:value-b="summary.debris + summary.clean"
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
									v-model="summary.shake"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="summary.clean"
										:value-b="summary.shake"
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
									v-model="summary.root"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="summary.shake"
										:value-b="summary.root + summary.jewelries"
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
									v-model="summary.jewelries"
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
									v-model="summary.jewelriesCut"
								></v-text-field>
							</v-col>
							<v-col cols="4">
								<div class="text-end d-flex flex-row ga-3">
									<v-spacer/>
									<CastUtilCheckBalance
										class="text-body-2"
										:value-a="summary.jewelries"
										:value-b="summary.jewelriesCut"
									/>
								
								</div>
							</v-col>
						</v-row>
						
						<div class="text-subtitle-2 font-weight-bold pa-2 text-indigo">
							<v-icon icon="mdi-account-hard-hat-outline"/>
							<span class="px-3 text-decoration-underline">{{ $t('assemblySetup') }}</span>
						</div>
						
						<v-row
							dense
							no-gutters
							class="ga-2 pa-2"
							align="center"
						>
							<v-col>{{ $t('spare') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									v-model="summary.spare"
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
							<v-col>{{ $t('loss') }}៖</v-col>
							<v-col cols="5">
								<v-text-field
									readonly
									reverse
									hide-details
									class=" text-error"
									v-model="summary.loss"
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
									v-model="summary.debrisAfterCast"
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
									v-model="summary.finished"
								></v-text-field>
							</v-col>
							<v-col cols="4">
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions>
						<v-btn
							height="48"
							block
							variant="tonal"
							:text="$t('check')"
							append-icon="$success"
						>
						</v-btn>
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