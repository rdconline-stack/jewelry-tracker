<script
	setup
	lang="ts"
>

const prop = defineProps<{
	timelines: any
}>();


const records = computed(() => {
	if (prop.timelines.length > 0) {
		return prop.timelines.reverse()
	}
	return []
})
</script>
<template>
	<v-timeline
		side="end"
		align="start"
	>
		<template v-for="item in records">
			<v-timeline-item
				dot-color="grey"
				size="x-small"
				rounded
				fill-dot
			>
				<template #opposite>
					<v-sheet
						min-width="200"
						max-width="200"
						class="d-flex flex-column align-start pl-2"
					>
						<strong class="text-body-2 font-weight-bold text-indigo">{{ item.description }}</strong>
						<div class="text-caption">{{ item.taskNumber }}</div>
					</v-sheet>
				</template>
				<div class="d-flex flex-column">
					<div class="d-flex flex-row">
						<div v-if="item.createdAt && !item.updatedAt">
							<UtilDateView
								class="text-caption"
								:show-day="true"
								:date="item.createdAt"
								format="DD/MM/YY hh:mm A"
							></UtilDateView>
						</div>
						<div
							v-if="item.updatedAt"
						>
							<UtilDateView
								class="text-caption"
								:show-day="true"
								:date="item.updatedAt"
								format="DD/MM/YY hh:mm A"
							></UtilDateView>
						</div>
					</div>
					<div
						class="d-flex flex-row ga-2"
						v-for="img in item.photos"
					>
						
						<div>
							<UtilImage
								:dialog="true"
								:src="img"
								:cover="true"
								:width="120"
								:height="70"
							/>
						</div>
					</div>
				
				</div>
			</v-timeline-item>
		</template>
	</v-timeline>

</template>


<style scoped>

</style>
