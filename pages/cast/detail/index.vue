<script setup lang="ts">
import type {CastDetail} from "~/types/cast";
import {useArrayFilter, useToNumber} from "@vueuse/core";
import type {Header} from "~/types/type";
import {statuesWax} from "~/types/utilities-filter";

const route = useRoute();
const router = useRouter();
const routeCompute = computed(() => {
	const id = route.query.id;
	const number = route.query.number;
	const entryNumber = route.query.entry;
	return {
		id,
		number,
		entryNumber
	}
});
const serverItems = ref<CastDetail[]>([]);
const statusMap = ref<any>({})
statuesWax.map((item: any) => {
	statusMap.value[item.value] = item;
});
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		value: (element: CastDetail) => `${element.index}.`,
		sortable: false,
		width: 20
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
	{
		title: $t('createdBy'),
		key: 'createdBy',
		sortable: false,
		width: 170
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		sortable: false,
		width: 170
	},
	{
		title: $t('updatedBy'),
		key: 'updatedBy',
		sortable: false,
		width: 170
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		width: 170
	},
	{
		title: $t('weight'),
		key: 'weightInit',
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
const filtered = computed(() => {
	if (routeCompute.value.id) {
		return useArrayFilter(
			serverItems.value,
			(element: CastDetail) => element.castId === useToNumber(<string>routeCompute.value.id).value
		).value
	}
	return serverItems.value
});
const filter = ref<any>({
	status: null
})
const status = statuesWax;
const getItem = async () => {
	loading.value = true
	const data = await useCast().listDetailById();
	if (data) {
		serverItems.value = data;
	}
	loading.value = false;
}
onMounted(async () => {
	await getItem();
})
</script>

<template>
	<v-data-table-virtual
		:items="filtered"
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
				<div v-if="routeCompute.id">
					<v-chip
						border
						rounded
						class="font-weight-bold"
						variant="flat"
						color="indigo"
					>
						{{ routeCompute.number }}
					</v-chip>
					&nbsp;
					<strong>( {{ routeCompute.entryNumber }} )</strong>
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
		<template #item.status="{value}">
			<CastUtilStatus
				v-if="value"
				:value
			/>
		</template>
		<template #item.info="{item}">
			<UtilJewelryInformation
				:hide-weight="true"
				:dialog-image="true"
				:show-material="false"
				:item
				:width="300"
			/>
		</template>
		<template #item.createdBy="{value}">
			<LogicStaff
				:id="value"
				#="{avatarUrl, fullName}"
			>
				<v-card
					width="170"
					border
					elevation="0"
					class="pa-1 d-flex flex-row align-center justify-space-between text-body-2 font-weight-bold rounded-lg"
				>
					<v-avatar size="40">
						<UtilImage
							:src="avatarUrl"
						/>
					</v-avatar>
					<div class="text-right flex-fill">{{ fullName }}</div>
				</v-card>
			</LogicStaff>
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				v-if="value"
				:date="value"
				format="DD/MM/YY hh:mm A"
				:show-day="true"
			/>
		</template>
		<template #item.updatedBy="{value}">
			<LogicStaff
				v-if="value"
				:id="value"
				#="{avatarUrl, fullName}"
			>
				<v-card
					width="170"
					border
					elevation="0"
					class="pa-1 d-flex flex-row align-center justify-space-between text-body-2 font-weight-bold rounded-lg"
				>
					<v-avatar size="40">
						<UtilImage
							:src="avatarUrl"
						/>
					</v-avatar>
					<div class="text-right flex-fill">{{ fullName }}</div>
				</v-card>
			</LogicStaff>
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