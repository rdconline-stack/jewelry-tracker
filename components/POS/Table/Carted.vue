<script setup lang="ts">
import type {CartItem} from "~/types/pos";
import type {Header} from "~/types/type";
import {useToNumber} from "@vueuse/core";

const items = defineModel<CartItem[]>();
const emit = defineEmits<{
	(e: 'remove', index: number): void;
}>();
const laborColor = ref('purple-accent-4')
const headers = ref<Header[]>([
	{
		title: '',
		key: 'avatarUrl',
		sortable: false,
		width: 80
	},
	{
		title: $t('info'),
		key: 'code',
		sortable: false,
		width: 140
	},
	
	{
		title: $t('quantity'),
		key: 'quantity',
		align: 'center',
		sortable: false,
		value: (v: CartItem) => 'X ' + v.quantity
	},
	{
		title: $t('materialRate'),
		key: 'materialRate',
		align: 'center',
		sortable: false,
	},
	{
		title: $t('weight'),
		key: 'weight',
		align: 'center',
		sortable: false,
	},
	{
		title: $t('weightPrice'),
		key: 'weightPrice',
		align: 'end',
		sortable: false,
	},
	{
		title: $t('laborCost'),
		key: 'laborCost',
		sortable: false,
		align: 'end',
		value: (v: CartItem) => '$ ' + v.laborCost
	},
	{
		title: $t('total'),
		key: 'total',
		align: 'center',
		sortable: false,
	},
	{
		title: '',
		key: 'action',
		align: 'end',
		sortable: false,
		maxWidth: '50'
	},
]);
const calculateWeightPrice = (netLevel: number, materialRate: number, weight: number) => {
	return (
		useToNumber(weight).value
		* useToNumber(netLevel).value / 100
		* useToNumber(materialRate).value / 1000)
}
const totalEachItem = (netLevel: number, materialRate: number, weight: number, laborCost?: number) => {
	const weightPrice =
		useToNumber(weight).value
		* useToNumber(netLevel).value / 100
		* useToNumber(materialRate).value / 1000;
	if (laborCost) {
		return weightPrice + useToNumber(laborCost).value
	}
	return weightPrice
}

</script>

<template>
	<v-data-table-virtual
		class="border-b"
		:items
		:headers
		:height="$vuetify.display.height - 250"
		key="itemId"
		fixed-header
		fixed-footer
		hover
	>
		<template #top>
			<slot></slot>
			<v-divider/>
		</template>
		<!--		<template #headers></template>-->
		<template #no-data>
			<UtilEmpty
				image="./empty.png"
				:opacity="50"
			/>
		</template>
		<template #bottom>
			<v-divider/>
			<slot name="footer" />
		</template>
		<template #item.index="{index}">
			{{ index + 1 }}.
		</template>
		<template #item.avatarUrl="{value, index}">
			<div class="d-flex flex-row ga-2 font-weight-bold justify-center align-center">
				{{ index + 1 }}.
				<UtilImage
					v-if="value"
					:width="80"
					:height="80"
					:src="value"
					:border="false"
					:dialog="true"
				/>
			</div>
		</template>
		<template #item.code="{item}">
			<div class="d-flex flex-column">
				<div>
					<InventoryUtilCategory
						:id="<number>item.categoryId"
						#default="{title}"
					>
						<b>{{ title }}-</b>
					</InventoryUtilCategory>
					<span>{{ item.title }}</span>
				</div>
				<div>
					<UtilMaterialView
						size="small"
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</div>
			</div>
		</template>
		<template #item.weight="{item}">
			<div><strong>{{ item.weight }}</strong> x {{ item.netLevel }}% =</div>
			<v-chip color="indigo" label class="font-weight-bold" v-if="item.netLevel">
				{{ useUtil().numberFormatToFixed(item.weight * item.netLevel / 100, 0) }}
			</v-chip>
		</template>
		<template #item.weightPrice="{item}">
			<div class="text-indigo font-weight-bold" v-if="item.netLevel && item.materialRate">$
				{{
					useUtil().numberFormatToFixed(
                        calculateWeightPrice(item.netLevel, item.materialRate, item.weight),
						0
					)
				}}
			</div>
		</template>
		<template #item.laborCost="{value}">
			<span :class="`text-${laborColor}`">{{value}}</span>
		</template>
		<template #item.total="{item}">
			<div class="text-body-2 font-weight-bold" v-if="item.netLevel && item.materialRate">$
				{{
					useUtil().numberFormatToFixed(
						totalEachItem(item.netLevel, item.materialRate, item.weight, item.laborCost || 0),
						0
					)
				}}
			</div>
		</template>
		<template #item.action="{index}">
			<v-btn
				size="small"
				variant="text"
				icon="mdi-close-circle-outline"
				@click="emit('remove', index)"
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>