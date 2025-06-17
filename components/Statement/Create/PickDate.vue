<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'selected', date: string): void
}>();

const events = ref([
	{
		title: '2',
		start: new Date(2025, 4, 15),
		end: new Date(2025, 4, 15),
	}, {
		title: '2',
		start: new Date(2025, 5, 2),
		end: new Date(2025, 5, 2),
	},
	{
		title: '22',
		start: new Date(),
		end: new Date(),
	}
])

</script>

<template>
	<UtilDialogCard
		:title="$t('pickDate')"
		icon="calendar-range"
	>
		<v-sheet
			height="600"
			class="overflow-y-auto"
		>
			<v-calendar
				:events
				hide-day-header
				hide-week-number
			>
				<template #event="{event, day}">
					<v-hover #="{isHovering, props}">
						<v-card
							@click="emit('selected', day?.isoDate)"
							class="pa-3 d-flex flex-column align-center text-body-2 ga-2"
							:color="isHovering? 'primary': ''"
							v-bind="props"
						>
							<div>បញ្ជី៖
								<v-chip>x{{ event.title }}</v-chip>
							</div>
						</v-card>
					</v-hover>
				</template>
			</v-calendar>
		</v-sheet>
	</UtilDialogCard>
</template>

<style scoped>

</style>