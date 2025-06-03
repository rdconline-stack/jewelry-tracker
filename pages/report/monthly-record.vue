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
	let list: any = []
	const {listStep} = useJewelry().steps()
	let foundSteps: any[] = []
	if (items.value && items.value.length > 0) {
		foundSteps = [...new Set(items.value.map((item: any) => item.step))]
	}
	if (listStep && listStep.length > 0) {
		list = listStep.filter((item: any) => foundSteps.includes(item.value))
	}
	return list.sort((a: any, b: any) => a.index - b.index)
})

const getListByStep = (step: string, month: number) => {
	let list: any[] = items.value
	list = list.filter((item: any) => item.step == step);
	list = list.filter((item: any) => {
		let date = new Date(item.startedDate)
		return date.getMonth() === month;
	});
	return list
}
</script>

<template>
	
	<div>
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
			<template v-if="steps.length > 0">
				<div
					class="pa-1"
					v-for="step in steps"
				>
					<ReportMonthlyEachStep
						:start-date="startDate"
						:end-date="endDate"
						:step
						:prev-item="getListByStep(step.value, getMonth(startDate))"
						:current-item="getListByStep(step.value, getMonth(endDate))"
					/>
				</div>
			</template>
			<template v-else>
				<div>
					<UtilEmpty :text="$t('noData') + '!'"/>
				</div>
			</template>
		
		</div>
	</div>
</template>

<style scoped>

</style>