<script>
import {useDate} from 'vuetify'

export default {
	data: () => ({
		type: 'month',
		types: ['month', 'week', 'day'],
		weekday: [0, 1, 2, 3, 4, 5, 6],
		weekdays: [
			{title: 'Sun - Sat', value: [0, 1, 2, 3, 4, 5, 6]},
			{title: 'Mon - Sun', value: [1, 2, 3, 4, 5, 6, 0]},
			{title: 'Mon - Fri', value: [1, 2, 3, 4, 5]},
			{title: 'Mon, Wed, Fri', value: [1, 3, 5]},
		],
		value: [new Date()],
		events: [],
		colors: ['blue', 'indigo', 'deep-purple', 'cyan', 'green', 'orange', 'grey darken-1'],
		titles: ['Cast', 'Holiday', 'PTO', 'Travel', 'Event', 'Birthday', 'Conference', 'Party'],
	}),
	mounted() {
		const adapter = useDate()
		this.getEvents({
			start: adapter.startOfDay(adapter.startOfMonth(new Date())),
			end: adapter.endOfDay(adapter.endOfMonth(new Date()))
		})
	},
	methods: {
		getEvents({start, end}) {
			const events = []
			
			const min = start
			const max = end
			const days = (max.getTime() - min.getTime()) / 86400000
			const eventCount = this.rnd(days, days + 20)
			
			for (let i = 0; i < eventCount; i++) {
				const allDay = this.rnd(0, 3) === 0
				const firstTimestamp = this.rnd(min.getTime(), max.getTime())
				const first = new Date(firstTimestamp - (firstTimestamp % 900000))
				const secondTimestamp = this.rnd(2, allDay ? 288 : 8) * 900000
				const second = new Date(first.getTime() + secondTimestamp)
				
				events.push({
					title: this.titles[this.rnd(0, this.titles.length - 1)],
					start: first,
					end: second,
					color: this.colors[this.rnd(0, this.colors.length - 1)],
					allDay: !allDay,
				})
			}
			
			this.events = events
		},
		getEventColor(event) {
			return event.color
		},
		rnd(a, b) {
			return Math.floor((b - a + 1) * Math.random()) + a
		},
	},
}
</script>
<template>
	<div>
		<v-sheet
			class="d-flex"
		>
			<!--			<v-select-->
			<!--				v-model="type"-->
			<!--				:items="types"-->
			<!--				density="compact"-->
			<!--				label="View Mode"-->
			<!--				variant="outlined"-->
			<!--				hide-details-->
			<!--			></v-select>-->
			<!--			<v-select-->
			<!--				v-model="weekday"-->
			<!--				:items="weekdays"-->
			<!--				density="compact"-->
			<!--				label="weekdays"-->
			<!--				variant="outlined"-->
			<!--				hide-details-->
			<!--			></v-select>-->
		</v-sheet>
		<v-sheet
			class="overflow-x-auto pa-1"
		>
			<v-calendar
				ref="calendar"
				v-model="value"
				:events="events"
				:view-mode="type"
				:weekdays="weekday"
			>
				<template #event="{event}">
					<v-chip
						class="mt-1 mr-1 font-weight-bold"
						size="small"
						variant="tonal"
						:color="event.color"
					>{{ event.title }}
					</v-chip>
				</template>
			</v-calendar>
		</v-sheet>
	</div>
</template>
<!--<template>-->
<!--	<div>-->
<!--		&lt;!&ndash;		<div>&ndash;&gt;-->
<!--		&lt;!&ndash;			<UtilCameraCapture/>&ndash;&gt;-->
<!--		&lt;!&ndash;		</div>&ndash;&gt;-->
<!--	</div>-->
<!--</template>-->

<style scoped>

</style>