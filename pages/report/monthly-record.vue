<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";
import {useDateFormat} from "@vueuse/core";

const {getPreviousMonth, getMonth, startOfMonth, endOfMonth} = useDate()


const startDate = ref<any>(startOfMonth(getPreviousMonth(new Date())));
const endDate = ref<any>(endOfMonth(new Date()));
const selectMonth = (month: number, year: number) => {
	endDate.value = endOfMonth(new Date(year, month, 2));
	startDate.value = startOfMonth(new Date(year, month - 1, 2));
	refresh()
}
const {
	data: items,
	status,
	refresh
} = await useLazyAsyncData('dashboard-daily-count', () => useReport().manufacturingDailyTrackingCount({
	startDate: useDateFormat(startDate.value, 'YYYY-MM-DD').value,
	endDate: useDateFormat(endDate.value, 'YYYY-MM-DD').value,
}));

const steps = computed<any>(() => {
	if (items.value && items.value.length > 0) {
		return [...new Set(items.value.map((item: any) => item.step))]
	}
	return []
})

const getListByStep = (step: string, month?: number) => {
	let list: any[] = items.value
	if (step) {
		list = list.filter((item: any) => item.step == step);
	}
	if (month) {
		list = list.filter((item: any) => {
			let date = new Date(item.startedDate)
			return date.getMonth() === month;
		});
	}
	return list
}
</script>

<template>
	
	<div class="d-flex flex-row align-center">
		<UtilPickableMonth @selected:month="selectMonth"/>
		<v-btn
			text="refresh"
			@click="refresh"
		/>
	</div>
	<div v-if="status == 'pending'">
		<UtilLoading/>
	</div>
	<div v-if="status == 'success'">
		<template v-for="step in steps">
			<div class="py-1">
				<ReportMonthlyEachStep
					:step
					:prev-item="getListByStep(step, getMonth(startDate))"
					:current-item="getListByStep(step, getMonth(endDate))"
				/>
			</div>
		</template>
	</div>
</template>

<style scoped>

</style>