<script setup lang="ts">
import type {CastDetail, ListCast} from "~/types/cast";
import {useToNumber} from "@vueuse/core";
import type {Header} from "~/types/type";
import {statuesWax} from "~/types/utilities-filter";

const route = useRoute();
const router = useRouter();
const castId = computed(() => useToNumber(<string>route.params.id).value)
const serverItems = ref<CastDetail[]>([]);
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
		align:'end',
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
const detail = ref<ListCast>()
const getItem = async () => {
	loading.value = true
	const data = await useCast().listDetailById(castId.value);
	if (data) {
		serverItems.value = data;
	}
	loading.value = false;
}
const change = (event: any)=> {
	if (event){
		getItem()
	}
}
const getDetail = async () => {
	const data = await useCast().findById(castId.value);
	detail.value = data
}
onBeforeMount(async ()=>{
	await getDetail();
})
onMounted(async () => {
	await getItem();
})
</script>

<template>
	<v-data-table-virtual
		:items="serverItems"
		:height="$vuetify.display.height - 115"
		:headers="headers"
		:loading="loading"
		fixed-header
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
					<strong>( {{detail.entryNumber}} )</strong>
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
				:width="300"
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
				:item
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>