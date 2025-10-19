<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";

const {startOfMonth, endOfMonth} = useDate()

const startDate = ref<any>();
const endDate = ref<any>();


const selectMonth = (month: number, year: number) => {
	if (!month || !year) return;
	const triggerDate = new Date(year, month, 15);
	startDate.value = startOfMonth(triggerDate);
	endDate.value = endOfMonth(triggerDate);
};


onBeforeMount(() => {
	startDate.value = startOfMonth(new Date());
	endDate.value = endOfMonth(new Date());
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