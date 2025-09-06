<script
	setup
	lang="ts"
>
const timelines = defineModel({
	default: []
})
</script>

<template>
	<div>
		<v-timeline
			density="comfortable"
			
			align="start"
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
								<div class="font-weight-bold">{{ item?.description }}</div>
								<div class="text-caption font-weight-bold">{{ item?.taskNumber }}</div>
							</v-sheet>
						</template>
						<template #icon>
							<span>{{ index + 1 }}</span>
						</template>
						<!--					-->
						<template #default>
							<div class="d-flex flex-column ga-1">
								<v-sheet>
									<UtilUserCreatedByProfile
										v-if="item.createdAt"
										:width="200"
										:item="item?.createdByProfile"
										:date="item.createdAt"
										:show-time-ago="true"
									></UtilUserCreatedByProfile>
									
									<UtilUserCreatedByProfile
										v-else-if="item.updatedAt"
										:width="200"
										:item="item?.updatedByProfile"
										:date="item.updatedAt"
										:show-time-ago="true"
									></UtilUserCreatedByProfile>
								</v-sheet>
								<v-sheet
									width="250"
									class="d-flex flex-row flex-wrap ga-1"
								>
									<template
										v-for="img in item.photos"
									>
										<UtilImgWithHover
											v-if="img"
											location="right center"
											:src="img"
											:cover="true"
											:width="120"
											:height="80"
											init-size="180"
										/>
									</template>
								</v-sheet>
							
							</div>
						</template>
					</v-timeline-item>
				</v-hover>
			</template>
		</v-timeline>
	</div>
</template>

<style scoped>

</style>