<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";
import {rand} from "@vueuse/core";

const emit = defineEmits<{
	(e: 'selected', date: string): void
}>();
const {endOfMonth, startOfMonth, getMonth, getYear} = useDate()

const selectedDate = ref(new Date());
const startDayOfMonth = ref(startOfMonth(selectedDate.value));
const endDayOfMonth = ref(endOfMonth(selectedDate.value));
const selectDate = (monthIndex: number, year: number): void => {
	selectedDate.value = new Date(year, monthIndex, 15);
	startDayOfMonth.value = startOfMonth(selectedDate.value)
	endDayOfMonth.value = endOfMonth(selectedDate.value)
}

const warningDays = ref(1)
const events = computed(() => {
	let randomEvents: any[] = [];
	for (let i = 1; i <= 2; i++) {
		let warning = false
		warning = i < 11;
		randomEvents.push({
			entryCounts: rand(1, 30),
			entryDetail: {
				weightInit: rand(4000, 10000),
				weightUpdated: rand(4000, 10000),
				weightLoss: rand(120, 600),
				weightRemaining: rand(400, 2000)
			},
			castCounts: rand(1, 10),
			jewelryFinishedCounts: rand(1, 16),
			jewelryTotalCounts: rand(15, 30),
			statement: {
				pendingCount: rand(0, 1),
				approvedCount: rand(1, 1),
			},
			start: new Date(getYear(selectedDate.value), getMonth(selectedDate.value), i),
			end: new Date(getYear(selectedDate.value), getMonth(selectedDate.value), i),
		})
	}
	return randomEvents
})

</script>

<template>
	
	<div>
		<UtilPickableMonth @selected:month="selectDate"/>
	</div>
	<v-sheet
		:height="$vuetify.display.height - 150"
		class="overflow-y-auto"
	>
		<v-calendar
			:events
			hide-header
			hide-day-header
			hide-week-number
		>
			<template #event="{event, day}">
				<v-hover #="{isHovering, props}">
					<v-card
						@click="emit('selected', day?.isoDate)"
						class="pa-1 d-flex flex-column align-center text-body-2 ga-1 mx-3 mb-3"
						:color="isHovering? 'primary': ''"
						:variant="day?.isToday ? 'tonal': 'text'"
						v-bind="props"
						min-height="150"
					>
						<v-divider/>
						<v-card-actions class="d-flex flex-row justify-space-between pa-1 align-center text-body-2">
							<b>{{ $t('jw') }}:</b>
							<v-sheet width="100">
								<v-progress-linear
									rounded-bar
									height="25"
									:model-value="percent(event.jewelryFinishedCounts, event.jewelryTotalCounts)"
									:color="colorPercent(percent(event.jewelryFinishedCounts, event.jewelryTotalCounts))"
								>
									<template v-slot:default="{ value }">
										<span>{{ Math.ceil(value) }}%</span>
									</template>
								</v-progress-linear>
							</v-sheet>
							<div>{{ event.jewelryFinishedCounts }} / <b>{{ event.jewelryTotalCounts }}</b></div>
						</v-card-actions>
					</v-card>
				</v-hover>
			</template>
		</v-calendar>
	</v-sheet>
</template>

<style scoped>

</style>