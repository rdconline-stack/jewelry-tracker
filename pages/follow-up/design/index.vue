<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import {useDate} from "vuetify/framework";

const filter = ref<any>({
	onlyMe: false,
})
const {data, status, refresh} = await useLazyAsyncData('unfinished-jw', () => useJewelry().unfinished(filter.value));
const orderDates = ref<string[]>([]);
const items = computed(() => {
	let designItems: any[] = [];
	let responseRecords: any[] = data.value.records || [];
	responseRecords = responseRecords.filter(item => item.productionStep.toLowerCase() == 'designing')
	orderDates.value = [...new Set(responseRecords.map(item => item.createdAt))];
	if (orderDates.value && orderDates.value.length > 0) {
		orderDates.value.forEach((orderDate ) => {
			designItems.push({
				start: new Date(orderDate),
				end: new Date(orderDate),
				designs: responseRecords.filter(item => item.createdAt === orderDate),
			})
		})
	}
	return designItems;
});

const today = ref([new Date()])

const updateFilter = (monthIndex: number, year: number) => {
	today.value[0] = new Date(year, monthIndex, 1)
}
</script>

<template>
	<div
		class="ma-auto"
		v-if="status === 'pending'"
	>
		<UtilLoading/>
	</div>
	<div v-else-if="status=='success'">
		<UtilPickableMonth @selected:month="updateFilter"/>
		<v-data-table-virtual :items>
			<template #item.designs="{ item }">
			
			</template>>
		</v-data-table-virtual>
<!--		<v-calendar-->
<!--			hide-header-->
<!--			v-model="today"-->
<!--			view-mode="month"-->
<!--			:events="items"-->
<!--		>-->
<!--			<template #event="{ event }">-->
<!--				<div>{{event.start}}</div>-->
<!--			</template>-->
<!--		</v-calendar>-->
	</div>
</template>

<style scoped>

</style>