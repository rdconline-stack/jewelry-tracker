<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";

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

const today = ref([new Date()])
const emit = defineEmits<{
	(e: 'selected', date: string): void
}>();
const {endOfMonth, startOfMonth, getMonth, getYear} = useDate()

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
		responseRecords.forEach((record: any) => {
			evts.push({
				statement: null,
				status: 'waiting',
				castCounts: record.totalEntryCount,
				jewelryFinishedCounts: record.totalJewelryFinished,
				jewelryTotalCounts: record.totalJewelryCount,
				start: new Date(record.castDate),
				end: new Date(record.castDate),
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
				<v-hover
					v-if="event"
					#="{isHovering, props}"
				>
					<v-card
						min-width="200"
						class="pa-1 d-flex flex-column align-center text-body-2 ga-1 mx-3 mb-3"
						:variant="day?.isToday ? 'tonal': 'text'"
						v-bind="props"
						min-height="150"
					>
						<v-chip
							variant="elevated"
							size="small"
							color="error"
							v-if="countsBetweenTwoDate(new Date(day?.isoDate),new Date()) > 10"
							label
							append-icon="mdi-alert"
						>ហួសថ្ងៃទូទាត់កម្ទេច
						</v-chip>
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
									<span class="text-body-2 font-weight-bold">{{
											statusByValue(
										<string>event.status)?.title}}</span>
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