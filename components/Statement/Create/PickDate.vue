<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";


const today = ref([new Date()])
const emit = defineEmits<{
	(e: 'selected', date: string): void
}>();
const {endOfMonth, startOfMonth} = useDate()

const selectedDate = ref(new Date());
const startDayOfMonth = ref(startOfMonth(selectedDate.value));
const endDayOfMonth = ref(endOfMonth(selectedDate.value));
const selectDate = (monthIndex: number, year: number): void => {
	today.value[0] = new Date(year, monthIndex, 1)
	selectedDate.value = new Date(year, monthIndex, 1);
	startDayOfMonth.value = startOfMonth(selectedDate.value)
	endDayOfMonth.value = endOfMonth(selectedDate.value)
	refresh()
}

const {
	data,
	status,
	refresh
} = useLazyAsyncData('casted_monthly', async () => await useCast().listCastedMonthly({
	start_date: useDateFormat(<any>startDayOfMonth.value, 'YYYY-MM-DD').value,
	end_date: useDateFormat(<any>endDayOfMonth.value, 'YYYY-MM-DD').value,
}));

const eventsComputed = computed(() => {
	let evts: any[] = [];
	if (status.value == 'success') {
		const responseRecords = data.value?.records;
		responseRecords.forEach((record: any, index: number) => {
			evts.push({
				status: record.statementStatus,
				castCount: record.totalCastCount,
				jewelryFinishedCounts: record.totalJewelryFinished,
				jewelryTotalCounts: record.totalJewelryCount,
				start: new Date(record.castDate),
				end: new Date(record.castDate),
				statementCount: record.totalStatementCount,
				entryCount: record.totalEntryCount,
				record: {...record}
			});
		})
	}
	return evts
})

const dialog = ref(false);
const component = shallowRef();
const bindingData = shallowRef({
	event: {},
	prop: {}
})
const detailJW = (item: any) => {
	jsonLog(item)
}
</script>

<template>
	<div class="pb-1">
		<UtilPickableMonth @selected:month="selectDate"/>
	</div>
	<v-sheet
		v-if="status === 'pending'"
		:height="$vuetify.display.height - 150"
	>
		<UtilLoading/>
	</v-sheet>
	<v-sheet
		v-if="status === 'success'"
		:height="$vuetify.display.height - 150"
		class="overflow-y-auto"
	>
		<v-calendar
			hide-header
			v-model="today"
			view-mode="month"
			:events="<any[]>eventsComputed"
		>
			<template #event="{event, day}">
				<StatementPickDateEvent
					:event
					:day
					@showCast="emit('selected',$event)"
				/>
			</template>
		</v-calendar>
	</v-sheet>
	<v-dialog
		v-model="dialog"
		persistent
	>
		<component
			:is="component"
			v-bind="bindingData.prop"
			v-on="bindingData.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>