<script
	setup
	lang="ts"
>

import type {Header} from "~/types/type";

const payments = defineModel('payments', {
	default: []
})

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('paymentType'),
		sortable: false,
		key: 'paymentType',
		width: 120
	},
	{
		title: $t('createdAt'),
		sortable: false,
		key: 'createdAt'
	},
	// {
	// 	title: $t('createdBy'),
	// 	sortable: false,
	// 	key: 'createdByProfile'
	// },
	{
		title: $t('photo'),
		sortable: false,
		key: 'photoUrls',
		align: 'center'
	},
	{
		title: $t('paymentMethod'),
		sortable: false,
		key: 'paymentMethod',
		align: 'center'
	},
	{
		title: $t('paymentDate'),
		sortable: false,
		key: 'paymentDate',
		align: 'center'
	},
	{
		title: $t('description'),
		sortable: false,
		key: 'description',
		width: 150
	},
	
	{
		title: $t('paymentAmount'),
		sortable: false,
		key: 'paymentAmount',
		align: 'end',
		value: (item: any) => `$ ${formatNumber(item.paymentAmount)}`,
		
	}

])

</script>

<template>
	<v-data-table-virtual
		class="border-t border-e border-s"
		density="compact"
		:items="payments || []"
		:headers
	>
		<template #no-data>
			<UtilEmpty :text="$t('noPaymentTransaction')"/>
		</template>
		<template #top>
			<div class="d-flex flex-row align-center justify-space-between ga-2 pa-1 pl-2">
				<span>{{ $t('paymentHistory') }}</span>
				<v-spacer></v-spacer>
				<slot name="add"></slot>
			</div>
			<v-divider></v-divider>
		</template>
		<template #item.index="{index}">
			{{ index + 1 }}.
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				:date="value"
				format="DD/MM/YYYY hh:mm A"
			/>
		</template>
		<template #item.createdByProfile="{value}">
			<UtilUserCreatedByProfile
				v-if="value"
				:item="value"
			/>
		</template>
		<template #item.photoUrls="{value}">
			<div
				class="d-flex justify-center py-1"
			>
				<UtilPhotos
					:width="100"
					:height="60"
					:src="value"
				/>
			</div>
		</template>
		<template #item.description="{value}">
			<UtilNoteView
				:width="150"
				:note="value"
			/>
		</template>
		<template #item.paymentAmount="{value}">
			<b>+ {{ value }}</b>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>