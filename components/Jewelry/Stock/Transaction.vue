<script
	setup
	lang="ts"
>
const item = ref([
	{
		id: 5,
		
	}
])
</script>

<template>
	<v-timeline
		density="comfortable"
		class="bg-indigo-lighten-5"
		align="center"
		side="end"
	>
		<v-timeline-item
			dot-color="pink"
			size="small"
		>
			<div class="d-flex">
				<strong class="me-4">5pm</strong>
				<div>
					<strong>New Icon</strong>
					<div class="text-caption">
						Mobile App
					</div>
				</div>
			</div>
		</v-timeline-item>
		
		<v-timeline-item
			dot-color="teal-lighten-3"
			size="small"
		>
			<div class="d-flex">
				<strong class="me-4">3-4pm</strong>
				<div>
					<strong>Design Stand Up</strong>
					<div class="text-caption mb-2">
						Hangouts
					</div>
				</div>
			</div>
		</v-timeline-item>
		
		<v-timeline-item
			dot-color="pink"
			size="small"
		>
			<div class="d-flex">
				<strong class="me-4">12pm</strong>
				<div>
					<strong>Lunch break</strong>
				</div>
			</div>
		</v-timeline-item>
		
		<v-timeline-item
			dot-color="teal-lighten-3"
			size="small"
		>
			<div class="d-flex">
				<strong class="me-4">9-11am</strong>
				<div>
					<strong>Finish Home Screen</strong>
					<div class="text-caption">
						Web App
					</div>
				</div>
			</div>
		</v-timeline-item>
	</v-timeline>
</template>

<style scoped>

</style>