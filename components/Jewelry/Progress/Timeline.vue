<script
	setup
	lang="ts"
>

const prop = defineProps<{
	timelines: any
}>();


</script>
<template>
	<v-timeline
		side="end"
		align="center"
	>
		<template v-for="(item, index) in timelines">
			<v-hover #default="{props, isHovering}">
				<v-timeline-item
					v-bind="props"
					rounded
					class="text-body-2"
					fill-dot
					size="small"
					:dot-color="isHovering ? 'accent': 'primary'"
				>
					<template #opposite>
						<v-sheet
							width="200"
							class="d-flex flex-column align-start pl-3"
						>
							<div>{{ item.description }}</div>
							<div class="text-caption font-weight-bold">{{ item.taskNumber }}</div>
						</v-sheet>
					</template>
					<template #icon>
						<span>{{ index + 1 }}</span>
					</template>
					
					<div class="d-flex flex-row-reverse align-start ga-1 pr-2">
						<div
							class="d-flex flex-row ga-1"
							v-for="img in item.photos"
						>
							
							<div>
								<UtilImage
									:dialog="true"
									:src="img"
									:cover="true"
									:width="120"
									:height="80"
								/>
							</div>
						
						</div>
						<v-sheet>
							<UtilUserCreatedByProfile
								:width="200"
								v-if="item.createdAt"
								:item="item.createdByProfile"
								:date="item.createdAt"
								:show-time-ago="true"
							></UtilUserCreatedByProfile>
							
							<UtilUserCreatedByProfile
								:width="200"
								v-else-if="item.updatedAt"
								:item="item.updatedByProfile"
								:date="item.updatedAt"
								:show-time-ago="true"
							></UtilUserCreatedByProfile>
						</v-sheet>
					</div>
				</v-timeline-item>
			</v-hover>
		</template>
	</v-timeline>

</template>


<style scoped>

</style>
