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
const statusByValue = (value: string): any => {
	return statues.value.find((item) => item.value === value) || {};
}
</script>

<template>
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
				v-if="countsBetweenTwoDate(new Date(day?.isoDate),new Date()) > 10 && event.status !='pending'"
				label
				append-icon="mdi-alert"
			>ហួសថ្ងៃទូទាត់កម្ទេច
			</v-chip>
			<div class="d-flex flex-row align-center justify-space-between">
				<pre>ចំនួនពុម្ភ៖</pre>
				<v-spacer/>
				<div class="text-h5 px-3">{{ formatNum(event?.castCount) }}</div>
			</div>
			<div>{{ event.statementCount || 'hh' }}</div>
			<div>{{ event.entryCount || 'hh' }}</div>
			
			<v-hover #default="{props, isHovering}">
				<v-card-actions
					v-bind="props"
					:class="{'border rounded': isHovering}"
					class="d-flex flex-row justify-space-between pa-1 align-center text-body-2 cursor-pointer  px-3"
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
					@click="emit('showCast', day?.isoDate)"
					min-width="200"
					:variant="event.status  != 'waiting' ? 'tonal':'elevated'"
					block
					:color="statusByValue(<string>event.status)?.color"
					:append-icon="statusByValue(<string>event.status).icon"
				>
					<div>
						<span class="text-body-2 font-weight-bold">{{ statusByValue(event.status)?.title }}</span>
					</div>
					<div> {{ event.status }}</div>
				</v-btn>
			</div>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>