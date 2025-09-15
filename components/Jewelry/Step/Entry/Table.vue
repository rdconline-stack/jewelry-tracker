<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const prop = withDefaults(defineProps<{
	items: any[],
	height?: number;
	additionalValid?: boolean

}>(), {
	height: 174,
	additionalValid: false,
});
const emit = defineEmits<{
	(e: 'pick', item: any): void;
	(e: 'ctrl:click', item: any): void;
}>()
const loading = defineModel('loading', {default: false});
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
		width: 120
	},
	{
		title: $t('customer') + '/' + $t('laborPrice'),
		key: 'customerId',
		sortable: false,
	},
	{
		title: $t('info') + $t('jw'),
		key: 'code',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('latestStage'),
		key: 'stage',
		sortable: false,
		align: 'center'
	},

	{
		key: 'action',
		sortable: false,
		align: 'end'
	}
];
const cartItems = defineModel('cartItems', {
	default: []
})


const validatePickable = (itemSelected: any): boolean => {
	if (cartItems.value.length === 0) return false;
	if (prop.additionalValid) return prop.additionalValid;
	const isAlreadySelected = cartItems.value.some(
		(item: any) => item.jewelryId === itemSelected.id
	);
	if (isAlreadySelected) return true;
	return cartItems.value[0].castId !== itemSelected.castId;
}

onMounted(() => {
	useJewelry().stages()
})
</script>

<template>
	<v-data-table-virtual
		fixed-header
		hover
		:loading
		:headers
		:items
		:height="$vuetify.display.height - height"
	>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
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
					v-if="item.castRemark"
					color="primary"
					variant="elevated"
				>{{ item.castRemark }}
				</v-chip>
				<pre
					class="text-caption cursor-pointer"
					@click.ctrl="emit('ctrl:click', item.castEntryNumber)"
				>{{ item.castEntryNumber }}</pre>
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
					show-weight-type='update'
					:dialog-image="true"
					:width="330"
					:item
				/>
			</div>
		</template>
		<template #item.stage="{ item}">
			<div class="d-flex justify-center">
				<LogicJewelryStage
					:value="item.manufacturingStage"
					#="{stageMap}"
				>
					<v-card
						variant="tonal"
						rounded
						class="text-center d-flex flex-column ga-1 justify-center align-center text-body-2"
						:color="stageMap.color"
						min-height="75"
						width="120"
					>
						<pre>{{ $t(stageMap.title) }}</pre>
						<v-icon
							size="30"
							:icon="stageMap.icon"
						/>
					</v-card>
				</LogicJewelryStage>
			</div>
		</template>
		<template #item.action="{ item }">
			<v-btn
				:disabled="validatePickable(item) || item.manufacturingStageStatus === 'BROKEN'"
				:color="item.manufacturingStageStatus === 'BROKEN' ? 'error': 'indigo'"
				:text="item.manufacturingStageStatus === 'BROKEN' ? $t('jw') + $t('broken') : $t('pick')"
				@click="emit('pick', item)"
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>