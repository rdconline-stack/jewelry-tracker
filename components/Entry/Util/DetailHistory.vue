<script
	setup
	lang="ts"
>
const prop = defineProps<{
	jewelryId: number;
}>();
const records = ref<{}[]>([])
</script>

<template>
	<v-sheet
		min-width="120"
		border
		rounded
		class="border-dashed pa-1"
	>
		<v-timeline
			dot-color="white"
			density="comfortable"
			align="start"
			side="end"
			fill-dot
		>
			<LogicEntryCategory
				:id="2"
				#="{color, icon, title}"
			>
				<v-timeline-item
					size="small"
				>
					<template #icon>
						<v-icon
							:color
							:icon
						/>
					</template>
					
					<div class="d-flex">
						<v-sheet
							min-width="100"
							class="me-4"
						>5pm
						</v-sheet>
						<div>
							
							<strong>{{ title }}</strong>
						</div>
					</div>
				
				</v-timeline-item>
			</LogicEntryCategory>
			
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
	</v-sheet>
</template>

<style scoped>

</style>