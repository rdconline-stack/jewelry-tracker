<script
	setup
	lang="ts"
>

const events = ref([
	{
		summary: {
			castedCount: 22,
			jewelryCastedCount: 99,
			finishedCount: 60,
			brokenCount: 4,
			notFinished: 40
		},
		start: new Date(2025, 2, 3),
		end: new Date(2025, 2, 3),
	},
	{
		summary: {
			castedCount: 12,
			jewelryCastedCount: 56,
			finishedCount: 22,
			brokenCount: 4,
			notFinished: 40
		},
		start: new Date(2025, 2, 4),
		end: new Date(2025, 2, 4),
	},
	{
		summary: {},
		start: new Date(2025, 2, 5),
		end: new Date(2025, 2, 5),
	},
	{
		summary: {
			castedCount: 12,
			jewelryCastedCount: 56,
			finishedCount: 22,
			brokenCount: 4,
			notFinished: 40
		},
		start: new Date(2025, 2, 6),
		end: new Date(2025, 2, 6),
	},
])


</script>
<template>
	<div>
		<v-sheet
			class="overflow-x-auto pa-1"
		>
			<v-calendar
				color="orange"
				:events
			>
				<template #event="{ event }">
					<div class="pa-2">
						
						<div v-for="e in Object.keys(event.summary)">
							{{ $t(e) }}: <b>{{ event.summary[e] }}</b>
						</div>
					</div>
				</template>
			</v-calendar>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>