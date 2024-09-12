<script
	setup
	lang="ts"
>
const prop = defineProps<{
	jewelryId: number;
}>();
const resource = ref({
	castNumber: 45,
	weight: 372,
	createdAt: new Date('2024-08-25').toString(),
})
const records = ref<{}[]>([])
</script>

<template>
	<v-sheet
		min-width="120"
		border
		rounded
		class="border-dashed pt-5 pr-5"
	>
		<v-timeline
			dot-color="white"
			density="comfortable"
			align="start"
			truncate-line="start"
			side="end"
			fill-dot
		>
			<v-timeline-item
				rounded
				min-height="70"
				icon="mdi-printer"
				dot-color="white"
				size="small"
			>
				<div class="d-flex">
					<strong class="me-4">12pm</strong>
					<div>
						<strong>Lunch break</strong>
					</div>
				</div>
			</v-timeline-item>
			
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
		
		</v-timeline>
	</v-sheet>
</template>

<style scoped>

</style>