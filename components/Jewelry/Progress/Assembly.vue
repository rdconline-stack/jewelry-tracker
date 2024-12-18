<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any;
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>();
const closeDialog = () => {
	emit('close')
};
const currentId = ref<number>()
const updateJewelryId = (id: number) => {
	currentId.value = id
};
onMounted(() => {
	currentId.value = prop.item.id
})
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2">{{ item.code || item.jewelryCode }}</v-card-title>
		<template v-if="item.complements && item.complements.length > 0">
			<v-divider/>
			<div
				class="pa-1 pb-0"
			>
				<v-btn-toggle
					border
					divided
					mandatory
					density="compact"
					@update:model-value="updateJewelryId"
				>
					<v-btn
						color="indigo"
						size="small"
						class="font-weight-bold"
						:value="item.id"
					>{{ item.jewelryCode }}
					</v-btn>
					<v-btn
						color="red"
						v-for="complement in item.complements"
						size="small"
						:value="complement.id"
					>
						{{ complement.code }}
					</v-btn>
				</v-btn-toggle>
			</div>
		</template>
		<v-card-text class="pa-1">
			<EntryUtilDetailHistory
				:jewelry-id="currentId"
				:height="600"
				:show-entry="true"
				:show-filter="true"
				#default="{progress}"
			>
				<dev-only>
					<v-timeline
						density="comfortable"
						align="start"
						side="end"
					>
						<v-timeline-item
							class="text-body-2"
							v-for="detail in progress"
						>
							<template #opposite>
								<UtilPhotos
									:width="120"
									v-if="detail.photos"
									:src="detail.photos"
								/>
							</template>
							<div class="d-flex flex-row">
								<v-sheet
									width="110"
									class="me-4"
								>
									<UtilDateView
										v-if="detail.createdAt"
										:date="detail.createdAt"
										format="DD/MM/YYYY hh:mm A"
									/>
									<UtilDateView
										v-if="detail.updatedAt"
										:date="detail.updatedAt"
										format="DD/MM/YYYY hh:mm A"
									/>
								</v-sheet>
								<v-sheet
									min-width="100"
									class="d-flex flex-column ga-1"
								>
									<strong>{{ detail.description }}</strong>
									<UtilUserCreatedByProfile
										v-if="detail.createdByProfile"
										:item="detail"
									/>
									<UtilUserCreatedByProfile
										v-if="detail.updatedByProfile"
										:item="detail"
									/>
								</v-sheet>
							</div>
						</v-timeline-item>
					</v-timeline>
				</dev-only>
			</EntryUtilDetailHistory>
		</v-card-text>
		<v-card-actions>
			<UtilBtnClose @close="closeDialog"/>
		</v-card-actions>
	</v-card>

</template>

<style scoped>

</style>