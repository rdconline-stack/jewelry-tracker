<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";
import {statuesWax} from "~/types/utilities-filter";
import {CastFormTriggerJewelry, CastUtilBackwardDetail} from "#components";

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


const categories = useState<any[]>('jewelryCategories', () => {
	return []
});
const summary = computed(() => {
	if (!detail.value) return;
	const totalCount = detail.value.totalCount;
	const totalCut = detail.value.totalCut;
	const totalBroken = detail.value.totalBroken;
	const totalDisorganize = Number(detail.value.totalCount) - Number(detail.value.totalCut + detail.value.totalBroken);
	return {
		totalCount,
		totalCut,
		totalBroken,
		totalDisorganize,
	}
})

const fetchData = async () => {
	loading.value = true
	try {
		const {info, details} = await useCast().infoById(castId.value);
		if (info) detail.value = info;
		if (details) {
			items.value = details
			items.value = Array.from(items.value ?? []).map((item: any, index: number) => {
				const parentId = Array.from(categories.value ?? []).find((c: any) => c.id === item.jewelryCategoryId);
				return {
					...item,
					castIndex: index + 1,
					parentCategoryId: parentId?.parentId ?? item.jewelryCategoryId
				};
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
	const status: 'broken' | 'wax' | 'cut' | 'cast' = b.item.status;
	if (status === 'cast') {
		componentType.value = CastFormTriggerJewelry
		eventAndProp.value = {
			prop: {
				item: b.item,
				weightCutBalance: detail.value.weightCutBalance,
			},
			event: {
				close: (event) => {
					if (event) fetchData()
					dialog.value = false;
					componentType.value = null
				}
			}
		}
	} else if (status === 'cut' || 'broken') {
		componentType.value = CastUtilBackwardDetail;
		eventAndProp.value = {
			prop: {
				id: b.item.id,
				jewelryId: b.item.jewelryId,
				icon: 'reiterate',
				title: 'លុបកាត់',
				type: 'warning',
				note: $t('weightWillBeReset'),
			},
			event: {
				cancel: (e) => {
					if (e) fetchData();
					dialog.value = false
					componentType.value = null
				},
			}
		}
	}
	if (status != 'wax') dialog.value = true
}
const reset = () => {
	const defaultFilter = {
		parentCategoryId: null,
		isCut: 'all',
		search: null
	}
	Object.keys(defaultFilter).forEach(key => {
		filter.value[key] = defaultFilter[key];
	})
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
		<div>
			<v-btn
				@click="reset"
				icon="$reset"
			></v-btn>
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
				<template #bottom>
					<v-divider/>
					<div
						class="pa-2 d-flex flex-row justify-space-between ga-1 align-center"
						v-if="summary"
					>
						<div>សរុប៖</div>
						<div>ចំនួនគ្រឿង៖ <b>{{ summary?.totalCount }}</b></div>
						<div>កាត់រូច៖
						</div>
						<v-chip
							color="success"
							label
							class="font-weight-bold"
							variant="flat"
						>{{ summary?.totalCut }}
						</v-chip>
						<div>ខូច៖ <b class="text-error">{{ summary?.totalBroken }}</b></div>
						<v-spacer/>
						<div>ចំនួនមិនទាន់កាត់៖
						</div>
						<v-chip
							variant="elevated"
							label
							color="accent"
						>{{ summary?.totalDisorganize }}
						</v-chip>
						<div>បំរែបំរួលទម្ងន់៖</div>
						<div>គ្រឿងចាក់រួច៖ <b class="px-2">{{ formatNum(detail?.weightJewelry) }}</b></div>
						<div>កាត់៖ <b class="px-2 text-success">{{ formatNum(detail?.weightJewelryCut) }}</b></div>
						<div>{{ summary.totalDisorganize > 0 ? '≈' : '=' }}</div>
						<v-chip
							label
							variant="elevated"
							color="error"
						>{{ formattedWeight(-detail?.weightCutBalance, true) }}
						</v-chip>
					</div>
				</template>
				<template #no-data>
					<UtilEmpty
					/>
				</template>
				<template #loading>
					<UtilLoading/>
				</template>
				<template #item.index="{item}">
					<b>{{ item.castIndex }}.</b>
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
							is-up-to-date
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