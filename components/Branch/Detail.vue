<script
	setup
	lang="ts"
>

const props = defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(e: 'close'): void
}>()

const tab = ref(false)

</script>

<template>
	<v-card>
		<v-toolbar density="compact">
			<template #prepend>
				<v-btn
					variant="tonal"
					rounded
					text="close"
					prepend-icon="mdi-close-circle"
					@click="emit('close')"
				/>
				<h4 class="ml-3 text-uppercase">{{ item.title }}</h4>
			</template>
		</v-toolbar>
		<div>

			<v-sheet elevation="4">
				<v-tabs color="primary">
					<v-tab value="one">Item One</v-tab>
					<v-tab value="two">Item Two</v-tab>
					<v-tab value="three">Item Three</v-tab>
				</v-tabs>

				<v-divider></v-divider>

				<v-tabs-window v-model="tab">
					<v-tabs-window-item value="one">
						<v-sheet
							class="pa-5"
							color="purple"
						>One
						</v-sheet>
					</v-tabs-window-item>
					<v-tabs-window-item value="two">
						<v-sheet
							class="pa-5"
							color="orange"
						>Two
						</v-sheet>
					</v-tabs-window-item>
					<v-tabs-window-item value="three">
						<v-sheet
							class="pa-5"
							color="brown"
						>Three
						</v-sheet>
					</v-tabs-window-item>
				</v-tabs-window>
			</v-sheet>
		</div>
	</v-card>
</template>

<style scoped>

</style>