<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(e: 'clickToMerge'): void
}>()
</script>

<template>
	<v-card
		@click="item.castStatus== 'cut' ?  emit('clickToMerge') : undefined"
		border
		class="pa-1 d-flex flex-row align-center"
		:class="item.castStatus !== 'cut' ? 'opacity-70' : ''"
	>
		<LogicEntryCategory
			:id="item.entryCategoryId"
			#default="{ title, color}"
		>
			<div class="flex-fill d-flex flex-column align-start">
				<strong>{{ item.entryNumber }}</strong>
				<div
					class="text-caption"
					:class="`text-${color}`"
				>{{ title }}
				</div>
				<v-chip
					v-if="item.castStatus == 'cut' && item.productionStep !== 'MERGED'"
					label
					size="small"
					prepend-icon="mdi-alert-box-outline"
					text="ចុចដើម្បីផ្គុំ"
					variant="flat"
					class="text-caption"
					color="indigo"
				/>
				<v-chip
					v-if="item.productionStep == 'MERGED'"
					label
					size="small"
					text="បានផ្គុំ"
					variant="tonal"
					class="text-caption font-weight-bold"
					color="success"
				/>
			</div>
			<div>
				<v-icon
					v-if="item.productionStep !== 'MERGED'"
					:color="item.isLocked ? 'error' : 'indigo'"
					:size="item.isLocked?25 : 30"
					:icon="item.castStatus == 'cut' ? 'mdi-layers-plus' : 'mdi-clock-alert' "
				></v-icon>
				<v-icon
					size="30"
					color="success"
					v-if="item.productionStep == 'MERGED'"
					icon="mdi-book-check"
				/>
			</div>
		</LogicEntryCategory>
	</v-card>
</template>

<style scoped>

</style>