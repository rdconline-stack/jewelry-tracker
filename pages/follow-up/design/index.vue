<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";

const filter = ref<any>({
	onlyMe: false,
})
const {data, status} = await useLazyAsyncData('unfinished-jw', () => useJewelry().unfinished(filter.value));
const orderDates = ref<string[]>([]);
const items = computed<any[]>(() => {
	let designItems: any[] = [];
	let responseRecords: any[] = data.value.records || [];
	let newItemsWithOrderDay: any[] = []
	
	responseRecords = responseRecords.filter(item => item.productionStep.toLowerCase() == 'designing');
	responseRecords.forEach(item => {
		newItemsWithOrderDay.push({
			...item,
			orderDate: useDateFormat(item.createdAt, 'YYYY-MM-DD').value,
		})
	})
	orderDates.value = [...new Set(newItemsWithOrderDay.map(item => item.orderDate))];
	if (orderDates.value && orderDates.value.length > 0) {
		orderDates.value.forEach((value) => {
			designItems.push({
				start: new Date(value),
				end: new Date(value),
				pending: newItemsWithOrderDay.filter(item => item.orderDate === value && item.stageStatus.toLowerCase() === 'pending').length,
				progress: newItemsWithOrderDay.filter(item => item.orderDate === value && item.stageStatus.toLowerCase() === 'in_progress').length,
				completed: newItemsWithOrderDay.filter(item => item.orderDate === value && item.stageStatus.toLowerCase() === 'completed').length,
				designs: newItemsWithOrderDay.filter(item => item.orderDate === value),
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
		<v-calendar
			hide-header
			v-model="today"
			view-mode="month"
			:events="<any[]>items"
		>
			<template #event="{ event }">
				<v-card
					min-width="200"
					class="d-flex flex-column align-center justify-center pa-2 text-caption"
				>
					<v-row justify="space-between" no-gutters>
						<v-col>រង់ចាំ៖</v-col>
						<v-col>{{ event.pending }}</v-col>
					</v-row>
					<div>{{ event.progress }}</div>
					<div>{{ event.completed }}</div>
					<div>{{ event.designs.length }}</div>
					<v-progress-linear
						:location="null"
						bg-color="#2196F3"
						buffer-color="#9575CD"
						color="#E91E63"
						buffer-opacity="1"
						:buffer-value="event.progress + event.pending"
						height="12"
						:max="event.designs.length"
						min="0"
						:model-value="event.pending"
						rounded
					></v-progress-linear>
				</v-card>
			</template>
		</v-calendar>
	</div>
</template>

<style scoped>

</style>