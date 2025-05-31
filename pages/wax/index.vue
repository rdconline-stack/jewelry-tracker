<script
	lang="ts"
	setup
>

const events = [
	{
		title: {
			day: 1,
			month: 1,
		},
		start: new Date(),
		end: new Date(),
		color: 'primary',
	},
	{
		title: 'hi',
		start: new Date(),
		end: new Date(),
		color: 'primary',
	}
]
</script>
<template>
	<v-calendar
		:events
	>
		<template #header>
			<div class="ma-3">HHRE</div>
		</template>
		<template #day-event="{event, day, allDay}">
			<div>{{ event }}</div>
			<div>{{ allDay }}</div>
			<div>{{ day.date }}</div>
		</template>
	</v-calendar>
</template>