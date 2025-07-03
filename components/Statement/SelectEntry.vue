<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'close'): void,
	(e: 'select', item: any): void,
}>();
const prop = defineProps<{
	entry: any
}>();
const loading = ref(false)
const refreshDataBeforeAdd = async () => {
	loading.value = true;
	const responseData = await useEntry().findById({
		entryId: prop.entry.id
	})
	if (responseData) {
		emit('select', responseData)
	}
	loading.value = false;
}
</script>

<template>
	<v-card>
		<v-sheet
			:height="700"
			class="overflow-y-auto"
		>
			<PrintEntry
				:item="entry"
			/>
		</v-sheet>
		<v-divider/>
		<v-card-actions>
			<v-btn
				text="close"
				@click="emit('close')"
				color="primary"
			/>
			<v-spacer/>
			<LogicEntryCategory
				:id="entry.categoryId"
				#default="{entry}"
			>
				<template v-if="entry.isRecyclable">
					<v-btn
						variant="elevated"
						:text="$t('pick')"
						append-icon="mdi-archive-arrow-down-outline"
						:loading
						:disabled="loading"
						@click="refreshDataBeforeAdd"
					/>
				</template>
				<template v-else>
					<div>
						<v-alert
							variant="tonal"
							color="error"
							density="compact"
							border="start"
							width="250"
						>
							<template #prepend>
								<v-icon icon="$warning"/>
							</template>
							<template #text>
								<span class="text-body-2">{{ $t('canMergeOnlyKindRecycleEntry') }}</span>
							</template>
						</v-alert>
					</div>
				</template>
			</LogicEntryCategory>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>