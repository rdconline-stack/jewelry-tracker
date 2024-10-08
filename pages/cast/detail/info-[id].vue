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
} = await useLazyAsyncData('castDetailById', () => useCast().listDetailById(Number(params.id)));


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
		align: 'end',
		width: 110,
		fixed: true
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
		title: $t('assemblySetup'),
		key: 'entry',
		sortable: false,
		align: 'center',
		width: '200'
	},
	{
		title: $t('average'),
		key: 'average',
		align: 'center',
		sortable: false,
		children: [
			{
				title: $t('debris'),
				key: 'weightDebris',
				align: 'center',
				sortable: false,
				width: 50,
				value: (item: any) => item.status !== 'broken' ? (item.weightDebris || 0) : ''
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
		value: (item: any) => item.status !== 'broken' ? (item.weightSell || 0) : ''
	}
]);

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
					:items="data"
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
						<v-hover
							#default="{
								props, isHovering
							}"
						>
							<v-card
								v-if="item.weightResult"
								@click="assemblyDetail(item)"
								v-bind="props"
								min-width="120"
								max-width="200"
								class="d-flex flex-row justify-space-between pa-2 py-4"
								:class="{'text-white font-weight-bold cursor-pointer bg-indigo':isHovering}"
							>
								<v-icon icon="mdi-file-cad"/>
								<v-spacer/>
								<div class="text-end">
									ប្រទាក់
								</div>
							</v-card>
						</v-hover>
					</template>
					<template #header.weightFinished="{column}">
						<div class="text-center text-success font-weight-bold d-flex flex-row justify-end align-center ga-2">
							<v-icon icon="mdi-check-decagram-outline"></v-icon>
							<div>{{ column.title }}</div>
						</div>
					</template>
					<template #item.weightFinished="{value, item}">
						<div
							class="d-flex flex-column align-end justify-end ga-2"
							v-if="item.weightResult"
						>
							<div>{{ value || 0 }}</div>
							<v-chip
								size="small"
								class="font-weight-bold font-italic"
							> ឈន សារុន
							</v-chip>
						</div>
					</template>
					<template #item.pos="{item, value}">
						<div>
							<div class="text-indigo font-weight-bold text-body-1">
								{{ value }}
							</div>
							<v-hover #default="{props, isHovering}">
								<div
									v-bind="props"
									:class="{'font-weight-bold text-decoration-underline cursor-pointer': isHovering}"
									v-if="item.status !== 'broken'"
									@click="viewInvoice(item.jewelryId)"
								>
									#POS243296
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
					class="fill-height pa-2"
				>
					<div class="pb-2 text-center text-capitalize">summary</div>
					<v-divider/>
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