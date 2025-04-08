<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const prop = defineProps<{ items: any[] }>();
const emit = defineEmits<{
	(e: 'pick', item: any): void
}>()

const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('latestUpdate'),
		key: 'updatedAt',
		sortable: false
	},
	{
		title: $t('cast'),
		key: 'cast',
		sortable: false,
		align: 'start',
		width: 140
	},
	{
		title: $t('customer') + '/' + $t('laborPrice'),
		key: 'customerId',
		sortable: false,
	},
	{
		title: $t('code'),
		key: 'code',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('hasEntry'),
		key: 'hasEntry',
		sortable: false
	},
	
	{
		key: 'action',
		sortable: false,
		align: 'end'
	}
];

const onSelected = (item: any) => {
	emit('pick', item);
}
</script>

<template>
	<v-data-table-virtual
		fixed-header
		hover
		:headers
		:items
		:height="$vuetify.display.height - 170"
	>
		<template #item.updatedAt="{item}">
			<UtilUserCreatedByProfile
				:date="item.updatedAt"
				:item="item.updatedByProfile"
				:show-time-ago="true"
			/>
		</template>
		<template #item.cast="{item}">
			<div class="d-flex flex-column ga-1 align-start">
				<v-chip
					colo="primary"
					variant="elevated"
				>{{ item.castRemark }}
				</v-chip>
				<pre class="text-caption">{{ item.castEntryNumber }}</pre>
			</div>
		</template>
		<template #item.customerId="{value, item}">
			<LogicCustomer
				v-if="value"
				:id="value"
				#default="{ foundCustomer}"
			>
				<div
					class="d-flex flex-column ga-1"
				>
					<div><b>{{ foundCustomer?.group }}</b>-{{ foundCustomer?.name }}</div>
					<div
						v-if="item.estimatedLaborCost>0"
						class="d-flex flex-row align-center ga-1"
					>
						<pre>ឈ្នួល៖</pre>
						<v-chip
							size="small"
							color="primary"
							class="font-weight-bold"
						>{{ formatCurrency(item.estimatedLaborCost, 'standard', 1) }}
						</v-chip>
					</div>
				</div>
			</LogicCustomer>
		</template>
		<template #item.code="{item}">
			<div class="d-flex justify-center">
				<UtilJewelryInformation
					show-weight-type='init'
					:dialog-image="true"
					:width="330"
					:item
				/>
			</div>
		</template>
		<template #item.hasEntry="{value, item}">
			<div v-if="value">{{ value }}</div>
			<div v-else>{{ $t('noEntryYet') }}</div>
		</template>
		<template #item.action="{ item }">
			<v-btn
				:text="$t('pick')"
				@click="onSelected(item)"
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>