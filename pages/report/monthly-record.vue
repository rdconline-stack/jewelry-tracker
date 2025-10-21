<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";

const {startOfMonth, endOfMonth, getMonth, getYear} = useDate()

const startDate = ref<any>();
const endDate = ref<any>();


const selectMonth = (month: number, year: number) => {
	if (!month || !year) return;
	const isCurrentDate = getYear(new Date()) === year && getMonth(new Date()) === month;
	console.log(isCurrentDate);
	const triggerDate = new Date(year, month, 15);
	startDate.value = startOfMonth(triggerDate);
	if (isCurrentDate) {
		endDate.value = new Date();
	} else {
		endDate.value = endOfMonth(triggerDate);
	}
};


onBeforeMount(() => {
	startDate.value = startOfMonth(new Date());
	endDate.value = new Date();
})

</script>

<template>
	<UtilPickableMonth @selected:month="selectMonth"/>
	<div class="pa-2">
		<ReportCardRecord
			variant="all"
			:start-date="startDate.toString()"
			:end-date="endDate.toString()"
		/>
	</div>
</template>

<style scoped>

</style>