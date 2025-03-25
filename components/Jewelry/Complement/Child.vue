<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	item: any,
	imgWidth?: number
	imgHeight?: number
}>(), {
	imgWidth: 90,
	imgHeight: 70,
})
</script>

<template>
	<v-card
		:height="80"
		min-width="300"
		border
		class="pa-1 ga-2 d-flex flex-row bg-orange-lighten-5"
	>
		<div>
			<UtilPhotos
				:width="imgWidth"
				:height="imgHeight"
				:src="item.avatarUrl"
				:dialog="true"
			/>
		</div>
		<div class="d-flex flex-column align-start">
			<strong class="text-start">{{ item.code }}</strong>
			<div>ទម្ងន់៖
				<v-chip
					v-if="item.initWeight"
					size="small"
					variant="flat"
					color="purple"
				>{{ item.initWeight }}
				</v-chip>
			</div>
			<div></div>
		</div>
	</v-card>
</template>

<style scoped>

</style>