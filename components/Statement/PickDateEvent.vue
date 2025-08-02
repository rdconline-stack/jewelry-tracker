<script
	setup
	lang="ts"
>
const prop = defineProps<{
	event: any,
	day: any,
}>()
const emit = defineEmits<{
	(e: 'showCast', date: any): void
}>();


const statues = ref<any[]>([
	{
		title: 'ស្ថិតក្នុងការងារជាង',
		icon: 'mdi-progress-download',
		value: 'progress',
		color: 'error'
	},
	{
		title: 'អាចបង្កើត',
		icon: 'mdi-square-rounded-badge-outline',
		value: 'pending',
		color: 'accent',
	},
	{
		title: 'បានបង្កើត',
		icon: 'mdi-send-clock-outline',
		value: 'created',
		color: 'primary',
	},
	{
		title: 'បានទទួល',
		icon: 'mdi-send-check-outline',
		value: 'approved',
		color: 'success',
	}
]);
const statusByValue = (value: string, isAvailable?: any): any => {
	if (isAvailable) {
		return statues.value.find((item) => item.value === value);
	}
	return statues.value[0]
}

const isOverDay = computed(() => {
	return countsBetweenTwoDate(new Date(), new Date(prop.event.start)) < -10 &&
		prop.event.status === 'pending';
})
</script>

<template>
	<v-hover
		v-if="event"
		#="{isHovering, props}"
	>
		<v-card
			:elevation="isHovering ? 6: 0"
			class="py-3 d-flex flex-column align-center text-body-2 ga-1 mx-3 mb-3"
			:variant="day?.isToday ? 'tonal': 'text'"
			v-bind="props"
			min-height="150"
		>
			<v-sheet
				width="220"
				class="d-flex flex-row align-center justify-space-between"
			>
				<pre>ចំនួនពុម្ភ៖</pre>
				<v-spacer/>
				<v-badge
					color="error"
					offset-x="5"
					offset-y="5"
					floating
					icon="mdi-calendar-remove-outline"
					:model-value="isOverDay"
				>
					<div class="text-h6 text-primary font-weight-bold">{{ formatNum(event?.castCount) }}</div>
				</v-badge>
			</v-sheet>
			<v-sheet
				width="220"
				class="d-flex flex-row align-center justify-space-between"
			>
				<pre>ចំនួនបញ្ជី៖</pre>
				<v-spacer/>
				<div class="text-subtitle-2 ">{{ formatNum(event.record.totalEntryCount) }}</div>
			</v-sheet>
			<v-sheet
				width="220"
				class="d-flex flex-row align-center justify-space-between"
			>
				<pre>បញ្ជីកម្ទេច៖</pre>
				<v-spacer/>
				<div class="text-subtitle-2 text-accent">{{ formatNum(event.record.totalStatementEntryCount) }}</div>
			</v-sheet>
			<v-sheet
				width="220"
				v-bind="props"
				class="d-flex flex-row justify-space-between py-1 align-center text-body-2 cursor-pointer  "
			>
				<div>{{ $t('jw') }}:</div>
				<v-sheet width="100">
					<v-progress-linear
						rounded-bar
						height="30"
						:model-value="percent(event.jewelryFinishedCounts, event.jewelryTotalCounts)"
						:color="colorPercent(percent(event.jewelryFinishedCounts, event.jewelryTotalCounts))"
					>
						<template v-slot:default="{ value }">
							<span :class="value>45 ? 'text-white': 'text-black'">{{ Math.ceil(value) }}%</span>
						</template>
					</v-progress-linear>
				</v-sheet>
				<div>{{ event.jewelryFinishedCounts }} / <b>{{ event.jewelryTotalCounts }}</b></div>
			</v-sheet>
			
			<div class="pt-2">
				<v-btn
					v-if="event.status"
					@click="emit('showCast', day?.isoDate)"
					block
					width="220"
					height="50"
					min-width="200"
					:variant="
						!(event.jewelryFinishedCounts === event.jewelryTotalCounts) ? 'text':
						event.status == 'approved' ?  'elevated':'tonal'"
					:color="statusByValue(<string>event.status, (event.jewelryFinishedCounts === event.jewelryTotalCounts))?.color"
					:append-icon="statusByValue(<string>event.status, (event.jewelryFinishedCounts === event.jewelryTotalCounts)).icon"
				>
					<div>
						<span class="text-body-2 font-weight-bold">
							{{
								statusByValue(event.status, (event.jewelryFinishedCounts === event.jewelryTotalCounts))?.title
							}}
						</span>
					</div>
				</v-btn>
			</div>
			<!--			<div>{{ isOverDay }}</div>-->
			<!--			<HelpJsonObj :obj="event.record"/>-->
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>