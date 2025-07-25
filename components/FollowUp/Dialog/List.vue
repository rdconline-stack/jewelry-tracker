<script
	setup
	lang="ts"
>
defineProps<{
	items: any[]
}>()
</script>

<template>
	<UtilDialogCard
		title="តារាងគ្រឿងរចនា"
		icon="list-status"
	>
		<v-sheet
			max-width="1430"
			min-height="500"
			max-height="700"
			class="overflow-auto d-flex flex-row flex-wrap align-content-start  ga-1 pa-1"
		>
			<template v-for="(item, index) in items">
				<v-card
					class="text-body-2"
					border
					width="344"
				>
					<div class="pa-2">{{ item.jewelryCode }}</div>
					<v-img
						height="200px"
						:src="useImageUrl(item.avatarUrl, 250, 250)"
						:lazy-src="useImageUrl(item.avatarUrl, 20, 20)"
						cover
					>
						<template v-slot:placeholder>
							<div class="d-flex align-center justify-center fill-height">
								<v-progress-circular
									color="grey-lighten-4"
									indeterminate
								></v-progress-circular>
							</div>
						</template>
					</v-img>
				</v-card>
			</template>
		</v-sheet>
	</UtilDialogCard>
</template>

<style scoped>

</style>