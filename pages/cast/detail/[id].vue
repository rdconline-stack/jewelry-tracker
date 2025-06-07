<script
	setup
	lang="ts"
>
import type {CastDetail, ListCast} from "~/types/cast";
import {useToNumber} from "@vueuse/core";
import type {Header} from "~/types/type";
import {statuesWax} from "~/types/utilities-filter";
import type {GroupAction} from "~/types/action";
import {CastActionBrokenDetail, CastUtilBackwardDetail} from "#components";

const route = useRoute();
const router = useRouter();
const castId = computed(() => useToNumber(<string>route.params.id).value)
const serverItems = ref<CastDetail[]>();
const selectedItem = ref<CastDetail>()
const statusMap = ref<any>({})
statuesWax.map((item: any) => {
	statusMap.value[item.value] = item;
});
const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('jewelryInfo'),
		key: 'info',
		sortable: false,
		width: 300
	},
	{
		title: $t('customer'),
		key: 'customerId',
		width: 220,
		sortable: false,
		align: 'center'
	},
	{
		title: $t('updatedBy'),
		key: 'updatedByProfile',
		sortable: false,
		width: 170
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		align: 'end',
		width: 185
	},
	// {
	// 	title: $t('weight'),
	// 	key: 'weightResult',
	// 	sortable: false,
	// 	align: 'start'
	// },
	{
		title: $t('photo'),
		key: 'photoUrls',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('remark'),
		key: 'note',
		sortable: false,
		align: 'start',
		value: (item: any) => item.note || item.description,
	},
	{
		title: $t('cutAction'),
		key: 'cutAction',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('status'),
		key: 'status',
		width: 120,
		sortable: false,
		align: 'center'
	},
	{
		title: $t('action'),
		key: 'action',
		align: 'end',
		sortable: false,
		width: 80
	}
]
const loading = ref(false);
const filter = ref<any>({
	status: null
})
const status = statuesWax;
const detail = ref<ListCast>();
const dialog = ref(false);
const componentType = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})
const actions = ref<GroupAction<CastDetail>[]>([
	{
		title: $t('return'),
		icon: 'mdi-undo-variant',
		color: 'error',
		cover(item: CastDetail) {
			return (item.status === 'cast' || item.status === 'wax');
		},
		onChange(item: CastDetail) {
			componentType.value = CastUtilBackwardDetail;
			selectedItem.value = item;
			eventAndProp.value = {
				prop: {
					icon: 'mdi-alert-octagon-outline',
					title: $t('areYouSure') + '?',
					type: 'warning',
					note: $t('weightWillBeReset'),
				},
				event: {
					cancel: () => {
						dialog.value = false
					},
					confirm: backwardDetail
				}
			}
			dialog.value = true
		},
	},
	{
		title: $t('damaged'),
		icon: 'mdi-alert-octagram-outline',
		cover(item: CastDetail) {
			return (item.status === 'wax' || item.status === 'broken' || item.status === 'cut');
		},
		onChange(item: CastDetail) {
			selectedItem.value = item;
			componentType.value = CastActionBrokenDetail;
			eventAndProp.value = {
				prop: {
					item: item
				},
				event: {
					close: closeEvent
				},
			}
			dialog.value = true
		}
	}
]);

const colorEqually = (quantity: number) => {
	if (quantity === 0) {
		return 'indigo'
	} else {
		return 'error'
	}
}
const closeEvent = (event: any) => {
	if (event) {
		getItem();
		getDetail();
	}
	dialog.value = false;
}
const getItem = async () => {
	loading.value = true
	const data = await useCast().listDetailById(castId.value);
	if (data) {
		serverItems.value = data;
		await getDetail();
	}
	loading.value = false;
}

const change = (event: any) => {
	if (event) {
		getDetail();
	}
}
const getDetail = async () => {
	detail.value = await useCast().findById(castId.value)
}
const backwardDetail = async () => {
	if (selectedItem.value) {
		const res = await useCast().backwardDetail(selectedItem.value.id)
		dialog.value = false
		if (res) {
			await getItem()
			await getDetail();
		}
	}
}

onBeforeMount(async () => {
	await getDetail();
})
onMounted(async () => {
	await getItem();
})

</script>

<template>
	<v-data-table-virtual
		:items="serverItems"
		:height="$vuetify.display.height - 170"
		:headers
		:loading="loading"
		fixed-header
		fixed-footer
		hover
		class="text-body-2"
	>
		<template #top>
			<div class="px-2 d-flex flex-row justify-space-between align-center">
				<v-btn
					variant="tonal"
					rounded
					prepend-icon="mdi-arrow-left-circle"
					class="font-weight-bold"
					:text="$t('back')"
					@click="router.back()"
				/>
				<div v-if="detail">
					<UtilMaterialView
						:code="detail?.materialCode"
						:level="<number>detail.netLevel"
					/>
					<v-chip
						border
						rounded
						class="font-weight-bold"
						variant="flat"
						color="indigo"
					>
						{{ detail.remark }}
					</v-chip>
					&nbsp;
					<strong>( {{ detail.entryNumber }} )</strong>
				</div>
				<v-sheet
					min-width="250"
					class="d-flex align-center ga-2"
				>
					<v-btn
						append-icon="mdi-refresh"
						variant="tonal"
						text="refresh"
						color="error"
						@click="getItem"
					></v-btn>
					<UtilMultiSearch :width="250"/>
					<v-responsive
						min-width="200"
						max-width="200"
						class="py-2"
					>
						<v-select
							:label="$t('status')"
							:items="status"
							v-model="filter.status"
							hide-details
						>
							<template #selection="{item}">
								<v-chip
									variant="text"
									:color="item.raw.color"
								>
									<template #prepend>
										<v-icon
											class="px-2"
											:icon="item.raw.icon"
										/>
									</template>
									<template #append>
										{{ item.raw.title }}
									</template>
								</v-chip>
							</template>
							<template #item="{item, props}">
								<v-list-item
									v-bind="props"
									variant="text"
									:class="`text-${item.raw.color}`"
								>
									<template #prepend>
										<v-icon
											:icon="item.raw.icon"
										/>
									</template>
								</v-list-item>
							</template>
						</v-select>
					</v-responsive>
				</v-sheet>
			</div>
			<v-divider/>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="pa-3 d-flex flex-row justify-space-between ga-1 align-center">
				<v-spacer/>
				{{ $t('total') }}:
				({{ detail?.weightJewelryCut }} + {{ detail?.weightRemnant }} / {{ detail?.weightJewelry }})
				<v-chip
					:color="colorEqually(detail?.weightCutBalance  || 0)"
					v-if="detail?.weightJewelry"
				>{{ $t('equally') }}:
					<b>{{ detail.weightCutBalance }}</b></v-chip>
			</div>
		</template>
		<template #no-data>
			<UtilEmpty
				:opacity="50"
				image="/empty.png"
				:text="$t('noData')"
			/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.status="{value}">
			<CastUtilStatus
				:value
			/>
		</template>
		<template #item.parentCode="{value}">
			<div
				class="font-weight-bold text-error mt-2"
				v-if="value"
			>
				<v-icon icon="mdi-alert-decagram-outline"/>&nbsp; គ្រឿងខ្វះ
			</div>
		</template>
		<template #item.info="{item}">
			<UtilJewelryInformation
				:hide-weight="true"
				:dialog-image="true"
				:show-material="true"
				:item
				:width="350"
			/>
		</template>
		<template #item.customerId="{value, item}">
			<div class="d-flex flex-column align-start ga-1">
				<LogicJewelryCategory
					:id="item.jewelryCategoryId"
					#="{description}"
				>
					<span class="text-caption">{{ description }}</span>
				</LogicJewelryCategory>
				<LogicCustomer
					:id="value"
					#="{customerName, group, color}"
				>
					<div>
						<span :class="`text-${color}`">{{ group }}</span>
						<b>-{{ customerName }}</b>
					</div>
				</LogicCustomer>
				<div class="text-body-2 text-indigo font-weight-bold">
					<v-icon
						icon="mdi-clipboard-list-outline"
						size="small"
					/>
					:{{ item.orderNumber || 'គ្មានលេខបញ្ជីកម្ម៉ង់' }}
				</div>
			</div>
		</template>
		<template #item.updatedByProfile="{value}">
			<UtilUserCreatedByProfile
				v-if="value"
				:item="value"
			/>
		</template>
		
		<template #item.updatedAt="{value}">
			<div class="d-flex justify-end">
				<UtilDateView
					v-if="value"
					:date="value"
					:show-day="true"
					format="DD/MM/YY hh:mm A"
				/>
			</div>
		</template>
		<template #item.weightResult="{value}">
			<strong class="text-indigo-darken-4">{{ value }}</strong>
		</template>
		<template #item.photoUrls="{value, item}">
			<div class="d-flex justify-center">
				<UtilPhotos
					:src="`${item.samplePhotos.join(';')}${value ? ';'+ value: '' }`"
					:width="120"
					:height="80"
				/>
			</div>
		</template>
		<template #item.note="{value}">
			<UtilNoteView
				:width="200"
				:height="70"
				:note="value || ''"
			/>
		</template>
		<template #item.cutAction="{item}">
			<CastUtilCutProgress
				:item
				@change="change"
			/>
		</template>
		<template #item.action="{item}">
			<UtilGroupAction
				:lists="actions"
				:item
			/>
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		width="auto"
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