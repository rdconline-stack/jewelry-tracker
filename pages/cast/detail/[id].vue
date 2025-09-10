<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {statuesWax} from "~/types/utilities-filter";
import {CastFormTriggerJewelry} from "#components";

const route = useRoute();
const {back} = useRouter();
const castId = computed(() => useToNumber(<string>route.params.id).value)
const items = ref<any[]>();
const detail = ref<any>();


//filter
const filter = ref<any>({
	parentCategoryId: null,
	isCut: 'all',
	search: null
})

const statusMap = ref<any>({});
const categoryIds = ref<number[]>([])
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
		align: 'center',
		width: 170
	},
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
		key: 'weightResult',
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
]
const loading = ref(false);

const dialog = ref(false);
const componentType = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})
const filteredItems = computed(() => {
	let filtered = items.value ?? []
	if (filter.value.search) filtered = searchStringKey(filtered, ['jewelryCode'], filter.value.search);
	if (filter.value.isCut !== 'all') {
		const cut = filter.value.isCut;
		if (cut) filtered = Array.from(filtered).filter((item: any) => item.status === 'cut' || item.status === 'broken');
		else filtered = Array.from(filtered).filter((item: any) => item.status === 'cast');
	}
	if (filter.value.parentCategoryId && filter.value.parentCategoryId.length > 0) {
		filtered = Array.from(filtered).filter((item: any) => filter.value.parentCategoryId.includes(item.parentCategoryId))
	}
	return filtered
})

// const actions = ref<any[]>([
// 	{
// 		title: $t('return'),
// 		icon: 'mdi-undo-variant',
// 		color: 'error',
// 		cover(item: CastDetail) {
// 			return (item.status === 'cast' || item.status === 'wax');
// 		},
// 		onChange(item: CastDetail) {
// 			componentType.value = CastUtilBackwardDetail;
// 			eventAndProp.value = {
// 				prop: {
// 					icon: 'mdi-alert-octagon-outline',
// 					title: $t('areYouSure') + '?',
// 					type: 'warning',
// 					note: $t('weightWillBeReset'),
// 				},
// 				event: {
// 					cancel: () => {
// 						dialog.value = false
// 					},
// 					confirm: () => {
//
// 					}
// 				}
// 			}
// 			dialog.value = true
// 		},
// 	},
// 	{
// 		title: $t('damaged'),
// 		icon: 'mdi-alert-octagram-outline',
// 		cover(item: CastDetail) {
// 			return (item.status === 'wax' || item.status === 'broken' || item.status === 'cut');
// 		},
// 		onChange(item: any) {
// 			componentType.value = CastActionBrokenDetail;
// 			eventAndProp.value = {
// 				prop: {
// 					item: item
// 				},
// 				event: {
// 					close: async () => {
// 						const res = await useCast().backwardDetail(item.id)
// 						dialog.value = false
// 					}
// 				},
// 			}
// 			dialog.value = true
// 		}
// 	}
// ]);

const categories = useState<any[]>('jewelryCategories', () => {
	return []
});

const fetchData = async () => {
	loading.value = true
	try {
		const {info, details} = await useCast().infoById(castId.value);
		if (info) detail.value = info;
		if (details) {
			items.value = details
			items.value = Array.from(items.value ?? []).map((item: any) => {
				const parentId = Array.from(categories.value ?? []).find((c: any) => c.id === item.jewelryCategoryId);
				return {...item, parentCategoryId: parentId?.parentId ?? item.jewelryCategoryId};
			})
			categoryIds.value = [...new Set(Array.from(items.value ?? []).map(d => d.parentCategoryId))];
		}
	} catch (e) {
		console.log(e)
	} finally {
		loading.value = false;
	}
}
const selected = (a, b) => {
	componentType.value = CastFormTriggerJewelry
	eventAndProp.value = {
		prop: {
			item: b.item
		},
		event: {
			close: (event) => {
				if (event) fetchData()
				dialog.value = false
			}
		}
	}
	if (a && b.item.status == 'cast') dialog.value = true
}

onMounted(() => {
	fetchData()
})
</script>

<template>
	<v-toolbar density="compact">
		<v-btn
			variant="tonal"
			rounded
			prepend-icon="mdi-arrow-left-circle"
			class="font-weight-bold"
			:text="$t('back')"
			@click="back"
		/>
		<div class="text-body-1 font-weight-bold px-2">កាត់គ្រឿងក្នុងពុម្ភ</div>
		<v-spacer/>
		<template v-if="detail">
			<UtilMaterialView
				variant="flat"
				:code="detail?.materialCode"
				:level="<number>detail.netLevel"
				:actual-level="detail.actualNetLevel"
			/>
			<div class="mx-3 text-body-2">( {{ detail?.entryNumber }} )</div>
			<v-chip
				border
				rounded
				class="font-weight-bold"
				variant="flat"
				color="indigo"
			>
				{{ detail?.remark }}
			</v-chip>
		</template>
		<v-spacer/>
		<v-btn
			append-icon="mdi-refresh"
			variant="tonal"
			text="refresh"
			color="error"
			@click="fetchData"
		></v-btn>
	</v-toolbar>
	<div class="d-flex flex-row ga-2 pa-2">
		<div>
			<v-btn-toggle
				mandatory
				border
				divided
				v-model="filter.isCut"
			>
				<v-btn value="all">ទាំងអស់</v-btn>
				<v-btn
					:value="false"
					color="accent"
					append-icon="mdi-checkbox-blank-circle-outline"
				>មិនទាន់កាត់
				</v-btn>
				<v-btn
					:value="true"
					color="success"
					append-icon="mdi-check-circle-outline"
				>កាត់រួច
				</v-btn>
			</v-btn-toggle>
		</div>
		<div>
			<v-text-field
				min-width="180"
				append-inner-icon="$search"
				:label="$t('search')"
				hide-details
				v-model="filter.search"
			></v-text-field>
		</div>
	</div>
	<v-divider/>
	<div class="d-flex flex-row ga-1 pa-1">
		<v-list
			elevation="5"
			min-width="200"
			class="ma-0 pa-0 border-e"
			return-object
			select-strategy="single-leaf"
			v-model:selected="filter.parentCategoryId"
		>
			<template v-for="id in categoryIds">
				<LogicJewelryCategory
					:id
					#="{description}"
				>
					<v-list-item
						class="border-b"
						:value="id"
					>
						<template #title>
							<span class="text-body-2">{{ description }}</span>

						</template>
						<template #subtitle>
							<span class="text-caption font-weight-bold text-primary">{{
									formatNum(sumArray(
										Array.from(items ?? []).filter(it => it.parentCategoryId == id),
										'weightResult'
									))
								}}</span>
						</template>
						<template #append>
							<v-chip class="font-weight-bold">
								x{{ formatNum(
								Array.from(items ?? []).filter(it => it.parentCategoryId == id).length
							) }}
							</v-chip>
						</template>
					</v-list-item>
				</LogicJewelryCategory>
			</template>
		</v-list>
		<div class="flex-fill">
			<v-data-table-virtual
				:items="filteredItems"
				:height="$vuetify.display.height - 220"
				:headers
				:loading
				density="compact"
				fixed-header
				fixed-footer
				hover
				class="text-body-2"
				@click:row="selected"
			>
				<template #top>

				</template>
				<template #bottom>
					<v-divider/>
					<!--					<div class="pa-2 d-flex flex-row justify-space-between ga-1 align-center">-->
					<!--						<v-spacer/>-->
					<!--						{{ $t('total') }}:-->
					<!--						({{ detail?.weightJewelryCut }} + {{ detail?.weightRemnant }} / {{ detail?.weightJewelry }})-->
					<!--						<v-chip-->
					<!--							:color="colorEqually(detail?.weightCutBalance  || 0)"-->
					<!--							v-if="detail?.weightJewelry"-->
					<!--						>{{ $t('equally') }}:-->
					<!--							<b>{{ detail?.weightCutBalance }}</b></v-chip>-->
					<!--					</div>-->
				</template>
				<template #no-data>
					<UtilEmpty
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
						:show-category="true"
						:item
						:width="350"
					/>
				</template>
				<template #item.customerId="{value, item}">
					<div class="d-flex flex-column align-start ga-1">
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
							:{{ item.orderNumber }}
						</div>
					</div>
				</template>
				<template #item.updatedByProfile="{value,item}">
					<UtilUserCreatedByProfile
						v-if="value"
						:item="value"
						:date="item.updatedAt"
						show-time-ago
					/>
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
				<!--				<template #item.action="{item}">-->
				<!--					<UtilGroupAction-->
				<!--						:lists="actions"-->
				<!--						:item-->
				<!--					/>-->
				<!--				</template>-->
			</v-data-table-virtual>
		</div>
	</div>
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