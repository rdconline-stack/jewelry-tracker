<script setup lang="ts">
import type {CastDetail, ListCast} from "~/types/cast";
import {useArrayFilter, useArrayReduce, useToNumber} from "@vueuse/core";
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
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('status'),
		key: 'status',
		width: 120,
		sortable: false,
		align: 'center'
	},
	{
		title: $t('jewelryInfo'),
		key: 'info',
		sortable: false,
		width: 300
	},
	// {
	// 	title: $t('createdBy'),
	// 	key: 'createdBy',
	// 	sortable: false,
	// 	width: 170
	// },
	// {
	// 	title: $t('createdAt'),
	// 	key: 'createdAt',
	// 	sortable: false,
	// 	width: 170
	// },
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
	{
		title: $t('weight'),
		key: 'weightResult',
		sortable: false,
		align: 'start'
	},
	{
		title: $t('cutAction'),
		key: 'cutAction',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('action'),
		key: 'action',
		align: 'end',
		sortable: false,
		width: 80
	}
])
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
		    return (item.status === 'wax' || item.status === 'broken' || item.status ==='cut');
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
const total = computed(() => {
	let cut: number = 0;
	let broken: number = 0;
	const filterBroken = ref<CastDetail[]>();
	const filterCut = ref<CastDetail[]>();
	if (serverItems.value) {
		filterBroken.value = useArrayFilter(serverItems.value, (item: CastDetail) => item.status === 'broken').value
		filterCut.value = useArrayFilter(serverItems.value, (item: CastDetail) => item.status === 'cut').value
	}
	if (filterBroken.value) {
		broken = useArrayReduce(filterBroken.value, (sum, item) => sum + item.weightResult, 0).value
	}
	if (filterCut.value) {
		cut = useArrayReduce(filterCut.value, (sum, item) => sum + item.weightResult, 0).value
	}
	return {cut, broken}
})
const colorEqually = (quantity: number) => {
	if (quantity === 0) {
		return 'indigo'
	} else {
		return 'error'
	}
}
const closeEvent = (event: any) => {
	if (event) {
		getItem()
	}
	dialog.value = false;
}
const getItem = async () => {
	loading.value = true
	const data = await useCast().listDetailById(castId.value);
	if (data) {
		serverItems.value = data;
	}
	loading.value = false;
}

const change = (event: any) => {
	if (event) {
		getItem()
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
		:height="$vuetify.display.height - 162"
		:headers="headers"
		:loading="loading"
		fixed-header
		fixed-footer
		hover
		class="text-body-2"
	>
		<template #top>
			<div class="px-3 d-flex flex-row justify-space-between align-center">
				<v-btn
					variant="tonal"
					rounded
					prepend-icon="mdi-arrow-left-circle"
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
				<div>
					<v-responsive min-width="200" max-width="200" class="py-2">
						<v-select
							variant="outlined"
							:label="$t('status')"
							:items="status"
							v-model="filter.status"
							hide-details
							density="comfortable"
						>
							<template #selection="{item}">
								<v-chip variant="text" :color="item.raw.color">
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
								<v-list-item v-bind="props" variant="text" :class="`text-${item.raw.color}`">
									<template #prepend>
										<v-icon
											:icon="item.raw.icon"
										/>
									</template>
								</v-list-item>
							</template>
						</v-select>
					</v-responsive>
				</div>
			</div>
			<v-divider/>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="pa-2 d-flex flex-row justify-space-between ga-1 align-center">
				<v-spacer/>
				{{ $t('total') }}:
				<v-chip color="error">{{ $t('damaged') }}: <b>{{ total.broken }}</b></v-chip>
				<v-chip color="indigo">{{ $t('cut') }}: <b>{{ total.cut }}</b></v-chip>
				({{ total.broken + total.cut }} / {{ detail?.weightJewelry }})
				<v-chip :color="colorEqually((total.broken + total.cut) - detail?.weightJewelry )"
						v-if="detail?.weightJewelry">{{ $t('equally') }}:
					<b>{{ (total.broken + total.cut) - detail?.weightJewelry }}</b></v-chip>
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
			<v-skeleton-loader
				type="list-item-three-line"
			/>
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.status="{value}">
			<CastUtilStatus
				:value
			/>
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
		<template #item.createdBy="{value}">
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				v-if="value"
				:date="value"
				format="DD/MM/YY hh:mm A"
				:show-day="true"
			/>
		</template>
		<template #item.updatedByProfile="{value}">
			<UtilUserCreatedByProfile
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
		<template #item.weightInit="{value}">
			<strong>{{ value }}</strong>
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