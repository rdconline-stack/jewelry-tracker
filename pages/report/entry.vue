<script setup lang="ts">
import type {EntryWithWeight} from "~/types/report";
import type {Header} from "~/types/type";

const headers: Header[] =[
	{
		title: $t('index'),
		key: 'index',
		width: 30,
		value: (item: any) => `${item.index}.`
	}
]


const items: EntryWithWeight[] = [
	{
		index: 1,
		categoryId: 1,
		entryId: 15,
		entryNumber: 'ENT00012',
		materialCode: null,
		netLevel: null,
		photoUrls: [],
		remain: 0,
		return: 0,
		weightInit: 6008,
		weightSpare: 200,
		weightJeweller: 5802,
		weightUpdate: 0
	},
	{
		index: 2,
		categoryId: 2,
		entryId: 16,
		entryNumber: 'ENT00013',
		materialCode: 'K',
		netLevel: 50,
		photoUrls: [],
		remain: 0,
		return: 0,
		weightInit: 6008,
		weightSpare: 200,
		weightJeweller: 5802,
		weightUpdate: 0,
	}
]
</script>

<template>
	<div>
		<v-data-table-server
			:headers="headers"
			:items="items"
			:items-length="items.length"
		></v-data-table-server>
	</div>
</template>

<style scoped>

</style>