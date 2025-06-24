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


const events = computed(() => {
	let randomEvents: any[] = [];
	for (let i = 1; i <= 18; i++) {
		let warning = false
		warning = i < 11;
		randomEvents.push({
			qty: rand(1, 10),
			warning,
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
						class="pa-1 d-flex flex-column align-center text-body-2 ga-1"
						:color="isHovering? 'primary': ''"
						v-bind="props"
					>
						<v-card-item v-if="event.warning">
							<template v-slot:subtitle>
								<v-icon
									color="error"
									icon="mdi-alert"
									size="18"
								></v-icon>
								{{ $t('overDate') }}
							</template>
						</v-card-item>
						<v-card-item v-else>
							<template v-slot:subtitle>
								<v-icon
									color="error"
									size="18"
								></v-icon>
							</template>
						</v-card-item>
						
						<v-card-text class="py-0">
							<v-row
								align="center"
								dense
							>
								<v-col
									class="text-h5"
								>
									{{ event.qty }}
								</v-col>
								
								<v-col
									class="text-right"
								>
								</v-col>
							</v-row>
						</v-card-text>
						
						<div class="d-flex py-1 justify-space-between">
							<v-list-item
								density="compact"
								prepend-icon="mdi-weather-windy"
							>
								<v-list-item-subtitle>123 km/h</v-list-item-subtitle>
							</v-list-item>
							
							<v-list-item
								density="compact"
								prepend-icon="mdi-weather-pouring"
							>
								<v-list-item-subtitle>48%</v-list-item-subtitle>
							</v-list-item>
						</div>
					
					
					</v-card>
				</v-hover>
			</template>
		</v-calendar>
	</v-sheet
		:height="$vuetify.display.height>
</template>

<style scoped>

</style>