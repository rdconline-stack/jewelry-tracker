<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";
import {useDateFormat} from "@vueuse/core";

definePageMeta({
	keepalive: false,
	key: 'cast_monthly',
})
const today = ref([new Date()])

const {startOfMonth, endOfMonth} = useDate()
const filter = ref({
	start_date: useDateFormat(startOfMonth(new Date()), 'YYYY-MM-DD').value,
	end_date: useDateFormat(endOfMonth(new Date()), 'YYYY-MM-DD').value,
})
const {
	data,
	status,
	refresh
} = useLazyAsyncData('casted_monthly', async () => await useCast().listCastedMonthly(filter.value));
const eventsComputed = computed(() => {
	let events: any[] = [];
	if (status.value === 'success') {
		data.value.records.forEach((item: any) => {
			events.push({
				summary: {
					castedCount: item.totalEntryCount,
					jewelryCastedCount: item.totalJewelryCount,
					brokenCount: item.totalJewelryBroken,
					finishedCount: item.totalJewelryFinished,
				},
				start: new Date(item.castDate),
				end: new Date(item.castDate),
			});
		})
	}
	return events
})

</script>
<template>
	<div>
		<v-sheet
			class="overflow-x-auto pa-1"
		>
			<v-calendar
				v-model="today"
				view-mode="month"
				:events="eventsComputed"
			>
				<template #header="{title}">
				</template>
				<template #event="{ event , day}">
					<div
						class="pa-4 d-flex flex-row justify-space-between flex-row-reverse ga-2 align-center"
						:class="day.isToday ? 'bg-indigo-lighten-5' : ''"
					>
						<div>
							<CastActionProgressByDay
								:value="event.summary.finishedCount"
								:main="event.summary.jewelryCastedCount"
							/>
						</div>
						<div class="d-flex flex-column ga-1">
							<div
								class="text-body-2"
								v-for="e in Object.keys(event.summary)"
							>
								{{ $t(e) }}: <b>{{ event.summary[e] }}</b>
							</div>
						</div>
					</div>
				</template>
			</v-calendar>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>