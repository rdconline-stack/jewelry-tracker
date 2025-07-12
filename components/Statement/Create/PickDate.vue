<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";
import {rand} from "@vueuse/core";

type StatementStatus = {
	status: 'progress',
} | {
	status: 'waiting',
} | {
	status: 'pending',
	remainingWeightMaterial: number;
	remainingWeightMaterialAudit: number
	weightLoss: number;
} | {
	status: 'approved',
	remainingWeightMaterial: number;
	remainingWeightMaterialAudit: number;
	weightLoss: number;
}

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


const statues = ref([
	{
		title: 'កំពុងដំណើរការ',
		icon: 'mdi-progress-download',
		value: 'progress',
		color: 'primary-light'
	},
	{
		title: 'អាចបង្កើត',
		icon: 'mdi-square-rounded-badge-outline',
		value: 'waiting',
		color: 'accent',
	},
	{
		title: 'បានបង្កើត',
		icon: 'mdi-send-clock-outline',
		value: 'pending',
		color: 'primary',
	},
	{
		title: 'បានទទួល',
		icon: 'mdi-send-check-outline',
		value: 'approved',
		color: 'success',
	}
]);
const statusByValue = (value: string) => {
	return statues.value.find((item) => item.value === value) || {};
}

const events = computed(() => {
	let randomEvents: any[] = [];
	let statementStatus: StatementStatus;
	for (let i = 1; i <= 11; i++) {
		let warning = false
		warning = i < 11;
		
		let finishedCount = rand(0, 30);
		let totalCount = rand(10, 30);
		if (finishedCount > totalCount) {
			finishedCount = rand(0, totalCount);
		}
		const randomStatus = randomArray(['progress', 'pending', 'approved', 'waiting'])
		statementStatus = {
			status: 'progress',
		};
		randomEvents.push({
			statement: statementStatus,
			status: randomStatus,
			castCounts: rand(1, 10),
			jewelryFinishedCounts: finishedCount,
			jewelryTotalCounts: totalCount,
			start: new Date(getYear(selectedDate.value), getMonth(selectedDate.value), i),
			end: new Date(getYear(selectedDate.value), getMonth(selectedDate.value), i),
		})
	}
	return randomEvents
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
						min-width="200"
						class="pa-1 d-flex flex-column align-center text-body-2 ga-1 mx-3 mb-3"
						:variant="day?.isToday ? 'tonal': 'text'"
						v-bind="props"
						min-height="150"
					>
						<div class="d-flex flex-row align-center justify-space-between">
							<pre>ចំនួនពុម្ភ៖</pre>
							<v-spacer/>
							<div class="text-h5 px-3">{{ event.castCounts }}</div>
						</div>
						
						<v-hover #default="{props, isHovering}">
							<v-card-actions
								v-bind="props"
								:class="{'border rounded': isHovering}"
								class="d-flex flex-row justify-space-between pa-1 align-center text-body-2 cursor-pointer  px-3"
								@click="detailJW(event)"
							>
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
						</v-hover>
						<div class="pt-2">
							<v-btn
								v-if="event.status"
								@click="emit('selected', day?.isoDate)"
								min-width="200"
								:variant="event.status  != 'waiting' ? 'tonal':'elevated'"
								block
								:color="statusByValue(<string>event.status)?.color"
								:append-icon="statusByValue(<string>event.status).icon"
							>
								<div>
									<span class="text-body-2 font-weight-bold" >{{statusByValue(<string>event.status).title}}</span>
								</div>
							
							</v-btn>
						</div>
					</v-card>
				</v-hover>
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