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
			
			<v-sheet
				width="220"
				class="d-flex flex-row align-center justify-space-between"
			>
				<pre>ចំនួនពុម្ភ៖</pre>
				<v-spacer/>
				<v-badge
					color="error"
					dot
					offset-y="5"
					floating
					:model-value="countsBetweenTwoDate(new Date(day?.isoDate),new Date()) > 10 && event.status !='pending'"
				>
					<div class="text-h6">{{ formatNum(event?.castCount) }}</div>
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
			</v-sheet>
			<div class="pt-2">
				<v-btn
					height="50"
					width="220"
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
				</v-btn>
			</div>
			<HelpJsonObj :obj="event.record"/>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>