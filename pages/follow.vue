<script
	setup
	lang="ts"
>

import type {Header} from "~/types/type";

const search = ref('')

const currentPage = ref(1);
const itemPerPage = ref(25);
const filter = ref({
	stages: null,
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
		width: 220
	},
	{
		title: $t('current') + $t('stage'),
		key: 'stage',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('status'),
		key: 'stageStatus',
		sortable: false,
		width: 200
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		width: 200
	},
	{
		title: $t('updatedBy'),
		key: 'updatedByProfile',
		width: 200,
		sortable: false,
		align: 'end'
	},
])


const {data, status} = await useLazyAsyncData('unfinishedJw', () => useJewelry().unfinished());

onMounted(() => {
	useJewelry().stages();
})

</script>

<template>
	<div
		class="text-center pt-3"
		v-if="status==='pending'"
	>
		Loading data!
	</div>
	
	<div
		class="text-center pt-3"
		v-if="status==='error'"
	>
		Error data!
	</div>
	<div v-if="status === 'success'">
		<div class="d-flex flex-row justify-start align-center ga-2 px-3">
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
					multiple
					v-model="filter.stages"
				/>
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
				:loading="status === 'pending'"
				icon="$search"
			/>
		</div>
		<v-divider/>
		<v-data-table
			v-model:items-per-page="itemPerPage"
			v-model:page="currentPage"
			:items-per-page="25"
			:headers
			:items="data.records"
			:height="$vuetify.display.height - 184"
			:items-per-page-text="$t('itemsPerPageText')"
			:search="search"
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
			<template #item.updatedByProfile="{value}">
				<UtilUserCreatedByProfile
					v-if="value"
					:item="value"
				/>
			
			</template>
			<template #item.stage="{value}">
				<JewelryStageStatus :value/>
			</template>
			<template #footer.prepend>
				{{ search }}
			</template>
		</v-data-table>
	</div>
</template>

<style scoped>

</style>