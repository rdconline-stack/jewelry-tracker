<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const item = defineModel('invoice');
const isEdited = defineModel('edited');


const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('code'),
		key: 'code',
		sortable: false,
		value: (item: any) => item.metadata?.code
	},
	{
		title: $t('description'),
		key: 'description',
		sortable: false
	},
	{
		title: $t('unit'),
		key: 'unit',
		sortable: false,
		value: (item: any) => item.metadata?.unit,
		width: 70
	},
	{
		title: $t('quantity'),
		key: 'quantity',
		align: 'end',
		sortable: false,
		value: item => formatNumber(item.quantity)
	},
	{
		title: $t('pricePerPiece'),
		key: 'unitPrice',
		sortable: false,
		align: 'end',
		value: item => `$${formatNumber(Math.abs(item.unitPrice))}`,
		width: 100,
	},
	{
		title: $t('total'),
		key: 'totalPrice',
		sortable: false,
		align: 'end',
		value: item => `$${formatNumber(Math.abs(item.totalPrice))}`,
		width: 100
	},
	{
		title: '',
		key: 'action',
		sortable: false,
		align: 'end'
	}
])
</script>

<template>
	<v-data-table-virtual
		class="border-t"
		:items="item.items || []"
		:headers
		:height="$vuetify.display.height -325"
	>
		<template #item.index="{index}">
			{{ index + 1 }}.
		</template>
		<template #item.code="{value}">
			<b>{{ value }}</b>
		</template>
		<template #item.quantity="{value, item}">
			<b v-if="item.quantity >= 0">{{ value }}</b>
		</template>
		<template #item.unitPrice="{value, item}">
			<b v-if="item.totalPrice > 0"> {{ value }}</b>
		</template>
		<template #item.totalPrice="{value, item}">
			<b><span v-if="item.totalPrice < 0">-</span> {{ value }}</b>
		</template>
		<template #item.action="{item}">
			<v-btn-group
				border
				divided
				v-if="isEdited"
			>
				<v-btn
					icon="mdi-restart"
				></v-btn>
				<v-btn
					color="error"
					variant="tonal"
					icon="mdi-close-box"
				></v-btn>
			</v-btn-group>
		</template>
		<template #bottom>
			<v-divider>
			</v-divider>
			<div class="pa-2 d-flex flex-row justify-space-between">
				{{ $t('total') }}
				<div class="text-body-2 font-weight-bold text-indigo">${{ formatNumber(item.totalAmount) }}</div>
			</div>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>