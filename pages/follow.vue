<script
	setup
	lang="ts"
>

import type {Header} from "~/types/type";

const onlyMe = ref(true);

const stageMap = useState<any>('StageJewelryMap');

const currentPage = ref(1);
const itemPerPage = ref(25);
const filter = ref({
	createdBy: null,
	stages: [],
	groupId: null,
	customerId: null,
	search: null,
})
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
		
	},
	{
		title: $t('jw') + $t('type'),
		key: 'categoryId',
		sortable: false,
		width: 170,
		
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		width: 220
	},
	{
		title: $t('photo'),
		key: 'avatarUrl',
		sortable: false,
		align: 'center',
		width: 130
	},
	{
		title: $t('jw') + $t('info'),
		key: 'jewelry',
		sortable: false,
		width: 300
	},
	{
		title: $t('deadline'),
		key: 'deadline',
		sortable: false,
		width: 160
	},
	{
		title: $t('createdBy'),
		key: 'createdByProfile',
		width: 180,
		sortable: false,
		align: 'start'
	},
	// {
	// 	title: $t('createdAt'),
	// 	key: 'createdAt',
	// 	sortable: false,
	// 	align: 'end',
	// 	width: 180
	// },
	{
		title: $t('currentWork'),
		key: 'stage',
		sortable: false,
		align: 'center',
		width: 220
	},
	{
		title: $t('status'),
		key: 'stageStatus',
		sortable: false,
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: true,
		width: 180
	},
	{
		title: $t('updatedBy'),
		key: 'updatedByProfile',
		width: 180,
		sortable: false,
		align: 'end'
	}
])


const {
	data,
	status,
	refresh
} = await useLazyAsyncData('unfinishedJw', () => useJewelry().unfinished({onlyMe: onlyMe.value}));

const itemsComputed = computed(() => {
	let items = data.value.records;
	if (status.value === 'success') {
		if (filter.value.stages && filter.value.stages.length > 0) {
			items = items.filter(item => filter.value.stages.includes(item.stage))
		}
		if (filter.value.groupId) {
			items = items.filter(item => item.customerGroup.includes(filter.value.groupId))
		}
		if (filter.value.customerId) {
			items = items.filter(item => item.customerId === filter.value.customerId);
		}
		if (filter.value.createdBy) {
			items = items.filter(item => item.createdBy === filter.value.createdBy);
		}
		if (filter.value.search) {
			items = items.filter(item => item.jewelryCode.toLowerCase().includes(String(filter.value.search).toLowerCase()));
		}
		return items;
	} else {
		return [];
	}
})

onMounted(() => {
	useJewelry().stages();
	useJewelry().currenStatus()
})

</script>

<template>
	<div
		v-if="status==='pending'"
		class="pt-5 text-center"
	>
		Loading data!!
	</div>
	<div v-if="status === 'success'">
		<div class="d-flex flex-row justify-start align-center ga-2 px-3">
			<v-checkbox
				color="indigo"
				:label="$t('myEntry')"
				hide-details
				class="font-weight-bold"
				v-model="onlyMe"
				@update:model-value="refresh"
			></v-checkbox>
			<v-responsive
				inline
				min-width="200"
				class="py-3"
			>
				<LogicUser
					:user-ids="data?.summary.createdBys"
					#default="{filteredUsers}"
				>
					<v-select
						:label="$t('createdBy')"
						:items="filteredUsers"
						item-value="id"
						hide-details
						clearable
						prepend-inner-icon="mdi-account"
						chips
						v-model="filter.createdBy"
					>
						<template #chip="{props, item}">
							<v-chip
								class="font-weight-bold"
								v-bind="props"
							>
								{{ item.raw.profile.firstname }} {{ item.raw.profile.lastname }}
							</v-chip>
						</template>
						<template #item="{props, item}">
							<v-list-item
								v-bind="props"
							>
								<template #title>
									{{ item.raw.profile.firstname }} {{ item.raw.profile.lastname }}
								</template>
							</v-list-item>
						</template>
					</v-select>
				</LogicUser>
			</v-responsive>
			<v-responsive
				inline
				min-width="230"
				class="py-3"
			>
				<v-select
					:label="$t('stage')"
					:items="data?.summary.stages"
					hide-details
					clearable
					chips
					multiple
					v-model="filter.stages"
				>
					<template #chip="{props, item}">
						<v-chip
							class="font-weight-bold"
							v-bind="props"
							:color="stageMap[item.value].color"
							:text="$t(stageMap[item.value].title)"
							:append-icon="stageMap[item.value].icon"
						>
						</v-chip>
					</template>
					<template #item="{props,item}">
						<v-list-item
							v-bind="props"
							:base-color="stageMap[item.value].color"
							:append-icon="stageMap[item.value].icon"
							:title="$t(stageMap[item.value].title)"
						></v-list-item>
					</template>
				</v-select>
			</v-responsive>
			<v-responsive
				max-width="230"
				class="py-3"
			>
				<v-select
					:label="$t('group')"
					:items="data?.summary.customerGroups"
					hide-details
					clearable
					v-model="filter.groupId"
				/>
			</v-responsive>
			<v-responsive
				max-width="250"
				class="py-3"
			>
				<v-select
					:label="$t('customer')"
					:items="data?.summary.customerIds"
					hide-details
					clearable
					prepend-inner-icon="mdi-card-account-details"
					v-model="filter.customerId"
				>
					<template #selection="{item}">
						<LogicCustomer
							:id="item.value"
							#default="{customerName}"
						>
							
							<div>{{ customerName }}</div>
						</LogicCustomer>
					</template>
					<template #item="{props, item}">
						<LogicCustomer
							:id="item.value"
							#default="{customerName}"
						>
							
							<v-list-item
								v-bind="props"
								:title="customerName"
							>
							
							</v-list-item>
						</LogicCustomer>
					</template>
				</v-select>
			</v-responsive>
			<v-responsive
				max-width="220"
				class="py-3"
			>
				<v-text-field
					:label="$t('search')"
					append-inner-icon="$search"
					hide-details
					clearable
					v-model="filter.search"
				/>
			</v-responsive>
			<v-btn
				variant="tonal"
				color="error"
				rounded
				text="refresh"
				:loading="status === 'pending'"
				append-icon="mdi-restart"
				@click="refresh"
			/>
		</div>
		<v-divider/>
		<v-data-table
			v-model:items-per-page="itemPerPage"
			v-model:page="currentPage"
			:items-per-page="25"
			:headers
			:items="itemsComputed"
			:height="$vuetify.display.height - 184"
			:items-per-page-text="$t('itemsPerPageText')"
			hover
			fixed-footer
			fixed-header
		>
			<template #item.index="{index}">
				<b>{{ (currentPage - 1) * itemPerPage + index + 1 }}.</b>
			</template>
			<template #item.categoryId="{value}">
				<LogicJewelryCategory
					v-if="value"
					:id="value"
					#default="{title,code}"
				>
					<b>{{ title }}</b>
				</LogicJewelryCategory>
			</template>
			<template #item.customerId="{value, item}">
				<LogicCustomer
					:id="value"
					#default="{customerName, group}"
				>
					<div class="d-flex flex-column ga-2">
						<div><b>{{ group }}</b>-<span>{{ customerName }}</span></div>
						<div
							v-if="item.orderNumber"
							class="text-caption"
						>{{ $t('orderNumber') }} :
							<v-hover #default="{props, isHovering}">
								<b
									v-bind="props"
									class="text-indigo cursor-pointer text-body-2 font-weight-bold"
									:class="{'text-decoration-underline': isHovering}"
								>{{ item.orderNumber }}</b>
							</v-hover>
						</div>
					</div>
				</LogicCustomer>
			</template>
			<template #item.avatarUrl="{value}">
				<div class="py-1 d-flex justify-center">
					<UtilImage
						:width="120"
						:height="80"
						:src="value"
						:dialog="true"
					/>
				</div>
			</template>
			<template #item.jewelry="{item}">
				<div class="d-flex flex-column">
					<div class="font-weight-bold">{{ item.jewelryCode }}</div>
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</div>
			</template>
			<template #item.deadline="{value}">
				<UtilDateView
					v-if="value"
					format="DD/MM/YYYY"
					:date="value"
				/>
			</template>
			<template #item.updatedAt="{value}">
				<UtilDateView
					v-if="value"
					class="text-indigo text-right"
					format="DD/MM/YYYY hh:mm A"
					:date="value"
				/>
			</template>
			<template #item.createdAt="{value}">
				<UtilDateView
					v-if="value"
					class="text-indigo text-right"
					format="DD/MM/YYYY hh:mm A"
					:date="value"
				/>
			</template>
			<template #item.createdByProfile="{value}">
				<UtilUserCreatedByProfile
					v-if="value"
					:item="value"
				/>
			</template>
			<template #item.updatedByProfile="{value}">
				<UtilUserCreatedByProfile
					v-if="value"
					:item="value"
				/>
			</template>
			<template #header.stage="{column}">
				<div class="fill-height border-e border-s d-flex align-center justify-center"><b>{{ column.title }}</b>
				</div>
			</template>
			<template #item.stage="{value}">
				<div class="d-flex justify-center border-e border-s fill-height">
					<JewelryStageStatus :value/>
				</div>
			</template>
			<template #item.stageStatus="{value}">
				<JewelryStageCurrent :value/>
			</template>
		</v-data-table>
	</div>
</template>

<style scoped>

</style>