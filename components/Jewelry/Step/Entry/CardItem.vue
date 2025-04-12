<script
	setup
	lang="ts"
>
defineProps<{
	item: any,
	disabled: boolean
}>();
const emit = defineEmits<{
	(e: 'selected', item: any): void
}>()

</script>

<template>
	<v-hover #default="{isHovering, props }">
		<v-card
			:disabled
			v-bind="props"
			border
			rounded
			min-width="270"
			:elevation="isHovering?  5: 0"
			class="d-flex flex-column ga-1 justify-center  text-body-2"
			@click="emit('selected', item)"
		>
			<div class="d-flex flex-row justify-space-between align-center pr-1 py-1">
				<div class="py-1 pl-2">{{ item.code }}</div>
				<v-spacer/>
				<v-chip
					size="small"
					class="font-weight-bold"
				>{{ item.grade }}
				</v-chip>
			</div>
			<UtilImage
				:border="false"
				:src="item.avatarUrl"
				width="270"
				height="170"
			/>
			<div class="d-flex flex-row justify-space-between align-center pr-1 py-1 ga-1">
				<div class="py-1 pl-2">{{ item.castEntryNumber }}</div>
				<v-chip
					size="small"
					variant="elevated"
					color="primary"
				>{{ item.castRemark }}
				</v-chip>
				<v-spacer/>
				<UtilMaterialView
					:code="item.materialCode"
					:level="item.netLevel"
					size="small"
					class="font-weight-bold"
				>{{ item.grade }}
				</UtilMaterialView>
			</div>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>